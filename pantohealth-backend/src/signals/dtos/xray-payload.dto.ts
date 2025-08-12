export interface XRayData {
  data: [number, [number, number, number]][];
  time: number;
}

export interface XRayPayload {
  [deviceId: string]: XRayData;
}
