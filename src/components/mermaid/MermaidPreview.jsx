import React, { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
  flowchart: {
    useMaxWidth: true
  }
})

const MermaidPreview = ({ code }) => {
  const containerRef = useRef(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!containerRef.current) return

    const renderDiagram = async () => {
      try {
        containerRef.current.innerHTML = ''
        const { svg } = await mermaid.render('mermaid-diagram', code)
        containerRef.current.innerHTML = svg
        setError(null)
      } catch (err) {
        setError(err.message)
        containerRef.current.innerHTML = `<p class="text-red-500">图表渲染错误: ${err.message}</p>`
      }
    }

    renderDiagram()
  }, [code])

  return (
    <div className="h-full w-full p-2 overflow-auto">
      {error ? (
        <div className="text-red-500 p-4">
          <p className="font-medium">Mermaid语法错误:</p>
          <p className="text-sm">{error}</p>
        </div>
      ) : (
        <div ref={containerRef} className="flex justify-center"></div>
      )}
    </div>
  )
}

export default MermaidPreview