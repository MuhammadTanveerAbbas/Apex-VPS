"use client";

export function OpenChatButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("apex:open-chat"))}
      className="mt-1 inline-block text-sm font-medium text-primary hover:underline"
    >
      Live chat now
    </button>
  );
}
