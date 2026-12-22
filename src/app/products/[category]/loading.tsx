export default function CategoryLoading() {
  return (
    <main aria-label="Loading product category" className="min-h-[70svh] bg-warm-white px-6 pb-16 pt-28 sm:px-12">
      <div className="mx-auto max-w-screen-2xl animate-pulse">
        <div className="mb-12 h-12 w-2/5 bg-soft-stone" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="aspect-[4/5] bg-soft-stone" />
          ))}
        </div>
      </div>
    </main>
  );
}
