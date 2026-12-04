export default function Rule() {
  return (
    <div aria-hidden className="relative h-px w-full">
      <div className="guide-h absolute top-0 left-1/2 w-screen -translate-x-1/2" />
      <span className="absolute -top-[2px] -left-[26.5px] hidden size-[5px] rounded-full bg-[rgb(var(--line)/0.4)] sm:block" />
      <span className="absolute -top-[2px] -right-[26.5px] hidden size-[5px] rounded-full bg-[rgb(var(--line)/0.4)] sm:block" />
    </div>
  );
}
