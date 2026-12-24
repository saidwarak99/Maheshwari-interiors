"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  onError: (message: string) => void;
}

interface State {
  hasError: boolean;
}

/**
 * Isolates WebGL / Three.js failures cleanly inside the Living Studio boundary
 * so route navigation and photographic fallback remain unaffected.
 */
export class StudioErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: Error) {
    this.props.onError(
      error?.message || "Unable to initialize 3D spatial rendering on this device."
    );
  }

  override render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}
