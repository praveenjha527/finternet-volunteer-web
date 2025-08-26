export function BackgroundPattern() {
  return (
    <div className="absolute inset-0 opacity-5 overflow-hidden">
      <div className="top-8 sm:top-20 left-2 sm:left-20 absolute border border-blue-200 rounded-full w-12 sm:w-32 h-12 sm:h-32"></div>
      <div className="top-16 sm:top-40 right-4 sm:right-32 absolute border border-blue-200 rounded-full w-8 sm:w-24 h-8 sm:h-24"></div>
      <div className="bottom-20 sm:bottom-32 left-1/4 absolute border border-blue-200 rounded-full w-16 sm:w-40 h-16 sm:h-40"></div>
      <div className="right-2 sm:right-20 bottom-8 sm:bottom-20 absolute border border-blue-200 rounded-full w-10 sm:w-28 h-10 sm:h-28"></div>
      <div className="top-1/2 left-1/2 absolute border border-blue-200 rounded-full w-32 sm:w-96 h-32 sm:h-96 -translate-x-1/2 -translate-y-1/2 transform"></div>

      <div
        className="sm:hidden absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      ></div>

      <div
        className="hidden lg:hidden sm:block absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "35px 35px",
        }}
      ></div>

      <div
        className="hidden lg:block absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      ></div>
    </div>
  );
}
