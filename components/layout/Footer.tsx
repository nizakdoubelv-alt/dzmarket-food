export const Footer = () => {
  return (
    <footer className="border-t border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} DzMarket Algeria. All rights reserved.
        </p>
        <p className="mt-2 text-xs text-gray-400">
          Connecting home cooks with food lovers via WhatsApp.
        </p>
      </div>
    </footer>
  );
};
