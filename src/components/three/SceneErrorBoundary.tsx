import { Component, type ReactNode } from 'react'

/** If WebGL fails for any reason, fall back silently to the static backdrop. */
export class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    if (import.meta.env.DEV) console.warn('[HeroScene] disabled:', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
