export type UnityInstance = {
  Quit: () => Promise<void>;
  SendMessage: (
    objectName: string,
    methodName: string,
    value?: string | number,
  ) => void;
};

export type UnityConfig = {
  dataUrl: string;
  frameworkUrl: string;
  codeUrl: string;
  streamingAssetsUrl: string;
  companyName: string;
  productName: string;
  productVersion: string;
  matchWebGLToCanvasSize?: boolean;
};

declare global {
  interface Window {
    createUnityInstance?: (
      canvas: HTMLCanvasElement,
      config: UnityConfig,
    ) => Promise<UnityInstance>;
    onUnityGameOver?: (score: number) => void;
  }
}
