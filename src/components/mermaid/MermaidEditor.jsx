import React, { useState, useEffect } from 'react'
import { Editor } from '@monaco-editor/react'
import MermaidPreview from './MermaidPreview'
import useCanvasStore from '../../stores/canvasStore'
import useUIStore from '../../stores/uiStore'
import { isMobile } from 'react-device-detect'

// 动态导入CodeMirror以避免在服务端渲染时出错
const CodeMirror = isMobile ? React.lazy(() => import('react-codemirror2').then(module => ({ default: module.Controlled }))) : null

// 为CodeMirror添加必要的CSS和模式
const loadCodeMirrorDependencies = async () => {
  if (isMobile) {
    const CodeMirror = await import('codemirror')
    await import('codemirror/lib/codemirror.css')
    await import('codemirror/mode/javascript/javascript')
    return CodeMirror
  }
}

const MermaidEditor = () => {
  const { mermaidCode, setMermaidCode } = useCanvasStore()
  const { isEditingMermaid, setEditingMermaid } = useUIStore()
  const [isPreview, setIsPreview] = useState(false)
  const [cmLoaded, setCmLoaded] = useState(false)

  useEffect(() => {
    if (!isEditingMermaid) {
      setIsPreview(false)
    }
  }, [isEditingMermaid])

  useEffect(() => {
    if (isMobile) {
      loadCodeMirrorDependencies().then(() => {
        setCmLoaded(true)
      })
    }
  }, [])

  const handleCodeChange = (value) => {
    setMermaidCode(value)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-medium">流程图编辑</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsPreview(!isPreview)}
            className={`px-3 py-1 rounded text-sm ${
              isPreview 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            {isPreview ? '编辑' : '预览'}
          </button>
          <button
            onClick={() => setEditingMermaid(false)}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm"
          >
            关闭
          </button>
        </div>
      </div>

      {isPreview ? (
        <div className="flex-1 border rounded-lg overflow-auto">
          <MermaidPreview code={mermaidCode} />
        </div>
      ) : (
        <div className="flex-1 border rounded-lg overflow-hidden">
          {isMobile ? (
            cmLoaded ? (
              <React.Suspense fallback={<div>Loading...</div>}>
                <CodeMirror
                  value={mermaidCode}
                  options={{
                    mode: 'text/plain',
                    theme: 'default',
                    lineNumbers: true,
                    viewportMargin: Infinity
                  }}
                  onBeforeChange={(editor, data, value) => {
                    handleCodeChange(value)
                  }}
                />
              </React.Suspense>
            ) : (
              <div>Loading editor...</div>
            )
          ) : (
            <Editor
              height="100%"
              defaultLanguage="markdown"
              value={mermaidCode}
              onChange={handleCodeChange}
              options={{
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                fontSize: 14,
                wordWrap: 'on'
              }}
            />
          )}
        </div>
      )}

      <div className="mt-2 text-xs text-gray-500">
        <p>使用Mermaid语法创建流程图，更多信息请访问 <a href="https://mermaid-js.github.io/" target="_blank" rel="noopener noreferrer" className="text-blue-500">mermaid-js.github.io</a></p>
      </div>
    </div>
  )
}

export default MermaidEditor