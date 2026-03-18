"use client"

export function ShaderAnimation() {
  return (
    <div
      className="w-full h-full absolute inset-0 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f1f2e 0%, #1a2a3a 25%, #0e7490 50%, #164e63 75%, #1a2a3a 100%)",
        backgroundSize: "400% 400%",
        animation: "gradient 15s ease infinite",
      }}
    >
      <style>{`
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  )
}
