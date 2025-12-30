export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center" data-testid="loading-spinner">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-primary/30 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
}
