import React from 'react';
import InfiniteCanvas from './components/Canvas/InfiniteCanvas';

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ThreadCanvas runtime error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetProjectSelection = () => {
    try {
      localStorage.removeItem('thread_canvas_current_project_id_v1');
    } catch {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-screen h-screen bg-[#F8FAFC] flex items-center justify-center p-6 text-slate-800">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">ThreadCanvas 渲染异常</h2>
            <p className="text-xs text-slate-600 font-mono break-all bg-slate-50 p-3 rounded-lg border border-slate-100">
              {String(this.state.error?.message || this.state.error || '未知前端错误')}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={this.handleReload}
                className="px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
              >
                重新加载
              </button>
              <button
                onClick={this.handleResetProjectSelection}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                重置当前画布选择并恢复
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <CanvasErrorBoundary>
      <InfiniteCanvas />
    </CanvasErrorBoundary>
  );
}
