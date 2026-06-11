function Loading() {
  return (
    <div className="w-[200px] h-[200px] my-[100px] mx-auto rounded-[20px] border-2 border-[#161616] bg-[#fdfdfb] flex flex-col items-center justify-center gap-[20px]">
      <div className="w-[60px] h-[60px] border-[6px] border-[#f3f3f3] border-t-[#161616] rounded-full animate-spin"></div>
      <span className="text-[16px] font-semibold text-[#161616]">Loading...</span>
    </div>
  );
}

export default Loading;
