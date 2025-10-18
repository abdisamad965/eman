export default function Footer() {
  return (
    <footer className="bg-[#f5f1ea] text-[#3d3d3d] py-8 px-4 border-t border-[#e0d8ce] mt-10">
      <div className="max-w-6xl mx-auto text-center space-y-2">
        <h3 className="text-lg font-semibold tracking-wide">Beauty Lounge</h3>
        <p className="text-sm">© 2025 All rights reserved.</p>
        <p className="text-sm">
          Follow us on{" "}
          <a href="#" className="text-[#b08c42] hover:underline font-medium">
            Instagram
          </a>{" "}
          &{" "}
          <a href="#" className="text-[#b08c42] hover:underline font-medium">
            Facebook
          </a>{" "}
          for the latest updates!
        </p>
      </div>
    </footer>
  );
}
