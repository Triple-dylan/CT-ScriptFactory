import { TextGenerateEffect } from './ui/text-generate-effect.jsx';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-2 border-ct-gray-200 rounded-full" />
        <div className="absolute inset-0 border-2 border-ct-maroon border-t-transparent rounded-full animate-spin" />
        <div className="absolute -inset-2 border border-ct-maroon/20 rounded-full animate-pulse" />
      </div>
      <TextGenerateEffect
        words="Crafting your scripts with Codie's voice..."
        className="text-center text-ct-gray-500"
        duration={0.3}
        filter={true}
      />
    </div>
  );
}
