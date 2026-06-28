export const BackgroundGlow = () => {
  return (
    <>
      <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[150px] pointer-events-none" />
    </>
  );
};
