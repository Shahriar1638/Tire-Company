// <img> with the same placehold.co fallback the mock's onerror handlers used.
export default function SmartImg({ fallback, ...props }) {
  return (
    <img
      {...props}
      onError={(e) => {
        if (fallback && e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
      }}
    />
  );
}
