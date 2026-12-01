import * as ort from 'onnxruntime-web';

ort.env.wasm.wasmPaths = '/ort/';
ort.env.wasm.numThreads = 1;

export const DEEPWEEDS_CLASSES = [
  'Chinee_apple',
  'Lantana',
  'Parkinsonia',
  'Parthenium',
  'Prickly_acacia',
  'Rubber_vine',
  'Siam_weed',
  'Snake_weed',
  'Negative',
] as const;

export type DeepWeedsClass = (typeof DEEPWEEDS_CLASSES)[number];
export type OnnxModelKind = 'classifier256' | 'yolo640';

export interface YoloDetection {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  conf: number;
  classId: number;
}

export interface YoloInferenceResult {
  detections: YoloDetection[];
  inferenceMs: number;
}

export interface SpeciesPrediction {
  className: DeepWeedsClass;
  probability: number;
}

export interface ClassifierInferenceResult {
  predictions: SpeciesPrediction[];
  topPrediction: SpeciesPrediction;
  inferenceMs: number;
}

const YOLO_INPUT_SIZE = 640;
const CLASSIFIER_INPUT_SIZE = 256;
const IMAGENET_MEAN = [0.485, 0.456, 0.406];
const IMAGENET_STD = [0.229, 0.224, 0.225];

function computeIoU(a: YoloDetection, b: YoloDetection): number {
  const interX1 = Math.max(a.x1, b.x1);
  const interY1 = Math.max(a.y1, b.y1);
  const interX2 = Math.min(a.x2, b.x2);
  const interY2 = Math.min(a.y2, b.y2);
  const interW = Math.max(0, interX2 - interX1);
  const interH = Math.max(0, interY2 - interY1);
  const interArea = interW * interH;
  const areaA = Math.max(0, a.x2 - a.x1) * Math.max(0, a.y2 - a.y1);
  const areaB = Math.max(0, b.x2 - b.x1) * Math.max(0, b.y2 - b.y1);
  const union = areaA + areaB - interArea;
  return union > 0 ? interArea / union : 0;
}

function applyNMS(boxes: YoloDetection[], iouThreshold = 0.45): YoloDetection[] {
  const sorted = [...boxes].sort((a, b) => b.conf - a.conf);
  const kept: YoloDetection[] = [];

  for (const candidate of sorted) {
    let suppressed = false;
    for (const selected of kept) {
      if (computeIoU(candidate, selected) > iouThreshold) {
        suppressed = true;
        break;
      }
    }
    if (!suppressed) {
      kept.push(candidate);
    }
  }
  return kept;
}

function toProbabilities(raw: Float32Array): number[] {
  const arr = Array.from(raw).slice(0, DEEPWEEDS_CLASSES.length);
  const sum = arr.reduce((acc, v) => acc + v, 0);
  const allInUnit = arr.every((v) => v >= 0 && v <= 1);
  if (allInUnit && Math.abs(sum - 1) < 0.02) {
    return arr;
  }
  const maxLogit = Math.max(...arr);
  const exps = arr.map((v) => Math.exp(v - maxLogit));
  const expSum = exps.reduce((acc, v) => acc + v, 0);
  return exps.map((v) => v / (expSum || 1));
}

export async function createYoloSession(modelBytes: ArrayBuffer): Promise<ort.InferenceSession> {
  return ort.InferenceSession.create(modelBytes, {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
  });
}

export async function detectOnnxModelKind(
  session: ort.InferenceSession,
): Promise<OnnxModelKind> {
  const inputName = session.inputNames[0] || 'input';

  // Probe 256x256 classifier layout first (WEED-002 official 9-class RGB 256^2)
  try {
    const dummy256 = new Float32Array(1 * 3 * CLASSIFIER_INPUT_SIZE * CLASSIFIER_INPUT_SIZE);
    const tensor256 = new ort.Tensor('float32', dummy256, [
      1,
      3,
      CLASSIFIER_INPUT_SIZE,
      CLASSIFIER_INPUT_SIZE,
    ]);
    const out256 = await session.run({ [inputName]: tensor256 });
    const firstOut = out256[session.outputNames[0]];
    if (
      firstOut &&
      ((firstOut.dims.length === 2 && firstOut.dims[1] === DEEPWEEDS_CLASSES.length) ||
        firstOut.data.length === DEEPWEEDS_CLASSES.length)
    ) {
      return 'classifier256';
    }
  } catch {
    // Model likely expects 640x640 detection input
  }

  return 'yolo640';
}

export async function runDeepWeedsClassifierInference(
  session: ort.InferenceSession,
  source: HTMLImageElement | HTMLVideoElement,
): Promise<ClassifierInferenceResult> {
  const offscreen = document.createElement('canvas');
  offscreen.width = CLASSIFIER_INPUT_SIZE;
  offscreen.height = CLASSIFIER_INPUT_SIZE;
  const ctx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    const fallback: SpeciesPrediction = { className: 'Negative', probability: 1 };
    return { predictions: [fallback], topPrediction: fallback, inferenceMs: 0 };
  }

  ctx.drawImage(source, 0, 0, CLASSIFIER_INPUT_SIZE, CLASSIFIER_INPUT_SIZE);
  const imgData = ctx.getImageData(0, 0, CLASSIFIER_INPUT_SIZE, CLASSIFIER_INPUT_SIZE).data;
  const planeSize = CLASSIFIER_INPUT_SIZE * CLASSIFIER_INPUT_SIZE;
  const floatInput = new Float32Array(3 * planeSize);

  for (let i = 0; i < planeSize; i++) {
    const p = i * 4;
    const r = imgData[p] / 255.0;
    const g = imgData[p + 1] / 255.0;
    const b = imgData[p + 2] / 255.0;
    floatInput[i] = (r - IMAGENET_MEAN[0]) / IMAGENET_STD[0];
    floatInput[planeSize + i] = (g - IMAGENET_MEAN[1]) / IMAGENET_STD[1];
    floatInput[2 * planeSize + i] = (b - IMAGENET_MEAN[2]) / IMAGENET_STD[2];
  }

  const inputName = session.inputNames[0] || 'input';
  const inputTensor = new ort.Tensor('float32', floatInput, [
    1,
    3,
    CLASSIFIER_INPUT_SIZE,
    CLASSIFIER_INPUT_SIZE,
  ]);

  const t0 = performance.now();
  const outputs = await session.run({ [inputName]: inputTensor });
  const inferenceMs = performance.now() - t0;

  const outputName = session.outputNames[0];
  const outputTensor = outputs[outputName];
  const probs = toProbabilities(outputTensor.data as Float32Array);

  const predictions: SpeciesPrediction[] = DEEPWEEDS_CLASSES.map((className, idx) => ({
    className,
    probability: probs[idx] ?? 0,
  })).sort((a, b) => b.probability - a.probability);

  return {
    predictions,
    topPrediction: predictions[0],
    inferenceMs,
  };
}

export async function runYoloInference(
  session: ort.InferenceSession,
  source: HTMLImageElement | HTMLVideoElement,
  sourceW: number,
  sourceH: number,
  confThreshold: number,
): Promise<YoloInferenceResult> {
  // Letterbox image into 640x640 canvas with neutral 114 gray padding
  const offscreen = document.createElement('canvas');
  offscreen.width = YOLO_INPUT_SIZE;
  offscreen.height = YOLO_INPUT_SIZE;
  const ctx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    return { detections: [], inferenceMs: 0 };
  }

  const scale = Math.min(YOLO_INPUT_SIZE / sourceW, YOLO_INPUT_SIZE / sourceH);
  const newW = Math.round(sourceW * scale);
  const newH = Math.round(sourceH * scale);
  const padX = Math.floor((YOLO_INPUT_SIZE - newW) / 2);
  const padY = Math.floor((YOLO_INPUT_SIZE - newH) / 2);

  ctx.fillStyle = 'rgb(114, 114, 114)';
  ctx.fillRect(0, 0, YOLO_INPUT_SIZE, YOLO_INPUT_SIZE);
  ctx.drawImage(source, padX, padY, newW, newH);

  const imgData = ctx.getImageData(0, 0, YOLO_INPUT_SIZE, YOLO_INPUT_SIZE).data;
  const planeSize = YOLO_INPUT_SIZE * YOLO_INPUT_SIZE;
  const floatInput = new Float32Array(3 * planeSize);

  for (let i = 0; i < planeSize; i++) {
    const p = i * 4;
    floatInput[i] = imgData[p] / 255.0;
    floatInput[planeSize + i] = imgData[p + 1] / 255.0;
    floatInput[2 * planeSize + i] = imgData[p + 2] / 255.0;
  }

  const inputName = session.inputNames[0] || 'images';
  const inputTensor = new ort.Tensor('float32', floatInput, [
    1,
    3,
    YOLO_INPUT_SIZE,
    YOLO_INPUT_SIZE,
  ]);

  const t0 = performance.now();
  const outputs = await session.run({ [inputName]: inputTensor });
  const inferenceMs = performance.now() - t0;

  const outputName = session.outputNames[0];
  const outputTensor = outputs[outputName];
  const raw = outputTensor.data as Float32Array;
  const dims = outputTensor.dims;

  const rawBoxes: YoloDetection[] = [];

  if (dims.length === 3) {
    const dim1 = dims[1];
    const dim2 = dims[2];

    if (dim1 < dim2 && dim1 >= 5) {
      const numChannels = dim1;
      const numAnchors = dim2;
      const numClasses = numChannels - 4;

      for (let a = 0; a < numAnchors; a++) {
        let bestClass = 0;
        let bestConf = 0;
        for (let c = 0; c < numClasses; c++) {
          const score = raw[(4 + c) * numAnchors + a];
          if (score > bestConf) {
            bestConf = score;
            bestClass = c;
          }
        }

        if (bestConf < confThreshold) continue;

        const cx = raw[0 * numAnchors + a];
        const cy = raw[1 * numAnchors + a];
        const bw = raw[2 * numAnchors + a];
        const bh = raw[3 * numAnchors + a];

        const x1 = Math.max(0, (cx - bw / 2 - padX) / scale);
        const y1 = Math.max(0, (cy - bh / 2 - padY) / scale);
        const x2 = Math.min(sourceW, (cx + bw / 2 - padX) / scale);
        const y2 = Math.min(sourceH, (cy + bh / 2 - padY) / scale);

        if (x2 > x1 && y2 > y1) {
          rawBoxes.push({ x1, y1, x2, y2, conf: bestConf, classId: bestClass });
        }
      }
    } else if (dim2 >= 6 && dim2 <= 100) {
      const numRows = dim1;
      for (let r = 0; r < numRows; r++) {
        const offset = r * dim2;
        const conf = raw[offset + 4];
        if (conf < confThreshold) continue;
        const x1 = Math.max(0, (raw[offset] - padX) / scale);
        const y1 = Math.max(0, (raw[offset + 1] - padY) / scale);
        const x2 = Math.min(sourceW, (raw[offset + 2] - padX) / scale);
        const y2 = Math.min(sourceH, (raw[offset + 3] - padY) / scale);
        const classId = Math.round(raw[offset + 5]);
        if (x2 > x1 && y2 > y1) {
          rawBoxes.push({ x1, y1, x2, y2, conf, classId });
        }
      }
    }
  }

  return {
    detections: applyNMS(rawBoxes, 0.45),
    inferenceMs,
  };
}
