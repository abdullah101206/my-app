"use client";
  
import React, { useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  type: string;
  price: string;
  numericPrice: number;
  originalPrice?: string;
  image: string;
  tag: string;
  edition: string;
  colorway: string;
  sizes: string[];
}

interface CartItem extends Product {
  size: string;
  quantity: number;
}

interface CheckoutDetails {
  name: string;
  phone: string;
  email: string;
}

interface NavLink {
  label: string;
  href: string;
}

interface StatItem {
  value: string;
  label: string;
}

interface FeatureItem {
  number: string;
  title: string;
  desc: string;
}

interface LookbookItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  span: string;
}

interface FooterColumn {
  title: string;
  links: NavLink[];
}

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: number, size: string, delta: number) => void;
  onRemoveItem: (id: number, size: string) => void;
  onCheckout: (details: CheckoutDetails) => void;
  checkoutDone: boolean;
  confirmedDetails: CheckoutDetails | null;
}

const products: Product[] = [
  {
    id: 1,
    name: "Air Jordan 1 High OG",
    type: "Men's Footwear",
    price: "$180",
    numericPrice: 180,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800",
    tag: "BESTSELLER",
    edition: "01 / ARCHIVE",
    colorway: "University Red / Sail",
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
  },
  {
    id: 2,
    name: "Nike Dunk Low Retro",
    type: "Lifestyle",
    price: "$125",
    numericPrice: 125,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    tag: "NEW ARRIVAL",
    edition: "02 / COURT",
    colorway: "Crimson / Black",
    sizes: ["US 7.5", "US 8.5", "US 9.5", "US 10.5", "US 11"],
  },
  {
    id: 3,
    name: "Adidas Originals Forum",
    type: "Streetwear",
    price: "$145",
    numericPrice: 145,
    originalPrice: "$165",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800",
    tag: "POPULAR",
    edition: "03 / STREET",
    colorway: "Cloud White / Core",
    sizes: ["US 8", "US 9", "US 10", "US 11"],
  },
  {
    id: 4,
    name: "Classic Heritage Runner",
    type: "Running",
    price: "$110",
    numericPrice: 110,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800",
    tag: "ESSENTIAL",
    edition: "04 / TRACK",
    colorway: "Charcoal / Volt",
    sizes: ["US 8", "US 9", "US 9.5", "US 10", "US 11"],
  },
  {
    id: 5,
    name: "Air Max 90 Infrared",
    type: "Heritage Air",
    price: "$160",
    numericPrice: 160,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800",
    tag: "LIMITED",
    edition: "05 / ICON",
    colorway: "Wolf Grey / Radiant",
    sizes: ["US 8.5", "US 9", "US 10", "US 11.5"],
  },
  {
    id: 6,
    name: "NB 550 Vintage Court",
    type: "Basketball Low",
    price: "$135",
    numericPrice: 135,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800",
    tag: "RESTOCKED",
    edition: "06 / STUDIO",
    colorway: "Cream / Forest",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
  },
];

const navLinks: NavLink[] = [
  { label: "New Arrivals", href: "#collection" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "About", href: "#about" },
];

const heroStats: StatItem[] = [
  { value: "100%", label: "Authenticated Pairs" },
  { value: "48H", label: "Express Dispatch" },
  { value: "15K+", label: "Collectors Served" },
];

const features: FeatureItem[] = [
  {
    number: "01",
    title: "Multi-Point Authentication",
    desc: "Every pair undergoes strict stitching, insole, box label, and UV verification before leaving our vault.",
  },
  {
    number: "02",
    title: "Curated Seasonal Vault",
    desc: "From deadstock grails to daily rotation essentials, handpicked by sneaker archivists.",
  },
  {
    number: "03",
    title: "Double-Boxed Protection",
    desc: "Reinforced transit packaging with live tracking and complimentary delivery over $150.",
  },
];

const lookbook: LookbookItem[] = [
  {
    id: 1,
    title: "CONCRETE MOTION",
    subtitle: "Autumn / Winter Street Editorial",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1200",
    span: "lg:col-span-7",
  },
  {
    id: 2,
    title: "COURT HERITAGE",
    subtitle: "Hardwood Classics Reimagined",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000",
    span: "lg:col-span-5",
  },
];

const footerColumns: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "New Arrivals", href: "#collection" },
      { label: "Collection", href: "#collection" },
      { label: "Lookbook", href: "#lookbook" },
      { label: "Brands", href: "#brands" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Authentication Process", href: "#about" },
      { label: "Shipping & Returns", href: "#" },
      { label: "Size Guide", href: "#" },
      { label: "Contact Vault", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
];

function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
  return (
    <article className="group bg-[#121212] border border-white/10 rounded-[28px] p-4 flex flex-col justify-between hover:border-[#d9ff3f]/60 transition">
      <div>
        <div className="relative rounded-2xl overflow-hidden bg-[#1a1a1a]">
          <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex justify-between items-center">
            <span className="text-[9px] font-extrabold tracking-[2px] bg-black/85 text-[#d9ff3f] px-3 py-1.5 rounded-full">
              {product.tag}
            </span>
            <span className="text-[9px] tracking-[2px] text-neutral-300 bg-black/70 px-3 py-1.5 rounded-full">
              {product.edition}
            </span>
          </div>

          <img
            src={product.image}
            alt={product.name}
            onClick={() => onQuickView(product)}
            className="w-full h-[290px] object-cover group-hover:scale-105 transition duration-500 cursor-pointer"
          />
        </div>

        <div className="mt-5 px-1">
          <div className="flex items-center justify-between text-[11px] text-neutral-500 uppercase tracking-[1.5px]">
            <span>{product.type}</span>
            <span>{product.colorway}</span>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="text-lg font-bold mt-1.5 group-hover:text-[#d9ff3f] transition cursor-pointer"
          >
            {product.name}
          </h3>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10 px-1 gap-2">
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-black">{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-neutral-500 line-through">
              {product.originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onAddToCart(product, product.sizes[1] || product.sizes[0])
            }
            className="text-[11px] font-bold uppercase tracking-[1.5px] border border-white/15 hover:border-[#d9ff3f] hover:text-[#d9ff3f] px-3.5 py-2 rounded-full transition cursor-pointer"
          >
            + Bag
          </button>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-[11px] font-bold uppercase tracking-[1.5px] bg-white/5 hover:bg-[#d9ff3f] hover:text-black px-4 py-2 rounded-full transition cursor-pointer"
          >
            Quick View ↗
          </button>
        </div>
      </div>
    </article>
  );
}

function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");

  useEffect(() => {
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#121212] border border-white/15 rounded-[32px] max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        <div className="relative bg-[#1a1a1a] h-[300px] md:h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-4 left-4 text-[9px] font-extrabold tracking-[2px] bg-black/85 text-[#d9ff3f] px-3 py-1.5 rounded-full">
            {product.tag}
          </span>
        </div>

        <div className="p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[2px] uppercase text-neutral-400">
                {product.edition} • {product.type}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#d9ff3f] hover:text-black flex items-center justify-center text-xs font-bold transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-[-1px] mt-3">
              {product.name}
            </h3>
            <p className="text-xs text-neutral-400 uppercase tracking-[2px] mt-1">
              {product.colorway}
            </p>

            <div className="flex items-baseline gap-3 mt-5">
              <span className="text-2xl font-black text-[#d9ff3f]">
                {product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-neutral-500 line-through">
                  {product.originalPrice}
                </span>
              )}
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-neutral-400 mb-3">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${selectedSize === size
                        ? "bg-[#d9ff3f] text-black border-[#d9ff3f]"
                        : "bg-white/5 text-white border-white/10 hover:border-white/30"
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, selectedSize)}
            className="mt-8 w-full bg-[#d9ff3f] text-black font-extrabold py-4 rounded-full text-xs tracking-[2px] uppercase hover:bg-white transition cursor-pointer"
          >
            Add To Bag — {product.price}
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  checkoutDone,
  confirmedDetails,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.numericPrice * item.quantity,
    0
  );
  const freeShipping = subtotal >= 150;

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !customerEmail.trim()
    ) {
      return;
    }
    onCheckout({
      name: customerName.trim(),
      phone: customerPhone.trim(),
      email: customerEmail.trim(),
    });
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#121212] border-l border-white/10 h-full flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <h3 className="text-lg font-black tracking-[-0.5px] uppercase">
                Your Vault Bag
              </h3>
              <span className="bg-[#d9ff3f] text-black text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#d9ff3f] hover:text-black flex items-center justify-center text-xs font-bold transition cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 bg-white/5 border border-white/10 rounded-2xl p-3.5 text-xs">
            {freeShipping ? (
              <p className="text-[#d9ff3f] font-semibold">
                ✓ Unlocked Complimentary Express Shipping
              </p>
            ) : (
              <p className="text-neutral-300">
                Add{" "}
                <span className="text-[#d9ff3f] font-bold">
                  ${150 - subtotal}
                </span>{" "}
                more for complimentary express shipping.
              </p>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto my-5 space-y-4 pr-1 min-h-[140px]">
          {checkoutDone ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-full bg-[#d9ff3f] text-black flex items-center justify-center text-2xl font-black mb-4">
                ✓
              </div>
              <h4 className="text-xl font-black uppercase">Order Confirmed</h4>
              {confirmedDetails && (
                <div className="mt-3 bg-white/5 border border-white/10 rounded-2xl p-4 text-left w-full text-xs space-y-1">
                  <p className="text-neutral-400">
                    Name:{" "}
                    <span className="text-white font-bold">
                      {confirmedDetails.name}
                    </span>
                  </p>
                  <p className="text-neutral-400">
                    Phone:{" "}
                    <span className="text-white font-bold">
                      {confirmedDetails.phone}
                    </span>
                  </p>
                  <p className="text-neutral-400">
                    Email:{" "}
                    <span className="text-white font-bold">
                      {confirmedDetails.email}
                    </span>
                  </p>
                </div>
              )}
              <p className="text-xs text-neutral-400 mt-3 max-w-xs leading-5">
                Your pairs have been queued for multi-point authentication and
                double-boxed dispatch.
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-sm font-bold text-neutral-300">
                Your bag is currently empty.
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Explore the collection to add authenticated pairs.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-4 bg-[#181818] border border-white/10 rounded-2xl p-3.5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover bg-black"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="text-sm font-bold leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        Size: {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id, item.size)}
                      className="text-[10px] text-neutral-500 hover:text-white uppercase tracking-wider cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-full px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.size, -1)}
                        className="text-xs font-bold px-1 hover:text-[#d9ff3f] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="text-xs font-bold px-1">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.size, 1)}
                        className="text-xs font-bold px-1 hover:text-[#d9ff3f] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-black text-[#d9ff3f]">
                      ${item.numericPrice * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && !checkoutDone && (
          <form
            onSubmit={handleFormSubmit}
            className="pt-4 border-t border-white/10 space-y-3"
          >
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#d9ff3f]">
              Collector Details
            </p>

            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Full Name"
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#d9ff3f]"
            />

            <input
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Phone No (e.g. +92 300 1234567)"
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#d9ff3f]"
            />

            <input
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#d9ff3f]"
            />

            <div className="pt-2">
              <div className="flex items-center justify-between text-xs uppercase tracking-[2px] text-neutral-400 mb-1.5">
                <span>Shipping</span>
                <span className="text-white font-bold">
                  {freeShipping ? "FREE" : "$15"}
                </span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-[2px] text-neutral-400">
                  Subtotal
                </span>
                <span className="text-2xl font-black">${subtotal}</span>
              </div>
              <button
                type="submit"
                className="w-full bg-[#d9ff3f] text-black font-extrabold py-4 rounded-full text-xs tracking-[2px] uppercase hover:bg-white transition cursor-pointer"
              >
                Checkout Now ↗
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [checkoutDone, setCheckoutDone] = useState<boolean>(false);
  const [confirmedDetails, setConfirmedDetails] =
    useState<CheckoutDetails | null>(null);
  const [emailInput, setEmailInput] = useState<string>("");
  const [subscribedEmail, setSubscribedEmail] = useState<string>("");
  const [secondsLeft, setSecondsLeft] = useState<number>(172800);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (totalSecs: number): string => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${String(hrs).padStart(2, "0")}H : ${String(mins).padStart(
      2,
      "0"
    )}M : ${String(secs).padStart(2, "0")}S`;
  };

  const filterTags: string[] = [
    "ALL",
    ...Array.from(new Set(products.map((item) => item.tag))),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesTag = selectedTag === "ALL" || product.tag === selectedTag;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.colorway.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  const handleAddToCart = (product: Product, size: string = "US 10"): void => {
    setCheckoutDone(false);
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { ...product, size, quantity: 1 }];
    });
    setActiveProduct(null);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id: number, size: string, delta: number): void => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: number, size: string): void => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const handleCheckout = (details: CheckoutDetails): void => {
    setConfirmedDetails(details);
    setCheckoutDone(true);
    setCartItems([]);
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubscribedEmail(emailInput.trim());
    setEmailInput("");
  };

  const totalBagCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f5f5f0] selection:bg-[#d9ff3f] selection:text-black">
      <div className="bg-[#d9ff3f] text-black py-2.5 px-6 flex items-center justify-center gap-6 text-[10px] font-extrabold tracking-[3px] uppercase">
        <span>Complimentary Express Shipping Over $150</span>
        <span className="hidden sm:inline">•</span>
        <span className="hidden sm:inline">100% Verified Authentic</span>
      </div>

      <nav className="sticky top-0 z-40 bg-[#0a0a0a]/85 backdrop-blur-xl px-6 md:px-16 h-20 flex items-center justify-between border-b border-white/10">
        <a
          href="#"
          className="text-2xl md:text-3xl font-black tracking-[-2px] flex items-center gap-2"
        >
          <span>KICKS</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#d9ff3f]" />
        </a>

        <div className="hidden lg:flex items-center gap-10 text-xs uppercase tracking-[2px] text-neutral-400">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#d9ff3f] transition"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="bg-white/5 hover:bg-[#d9ff3f] hover:text-black border border-white/15 px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-[2px] flex items-center gap-2.5 transition cursor-pointer"
        >
          <span>Bag</span>
          <span className="bg-[#d9ff3f] text-black px-2 py-0.5 rounded-full text-[10px] font-black">
            {totalBagCount}
          </span>
        </button>
      </nav>

      <section className="px-6 md:px-16 pt-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#121212] border border-white/10 rounded-[32px] p-8 sm:p-12 md:p-14">
            <div>
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
                <span className="w-2 h-2 rounded-full bg-[#d9ff3f]" />
                <span className="text-[10px] font-semibold tracking-[3px] uppercase text-neutral-300">
                  Season 2026 — Vault Release 04
                </span>
              </div>

              <h1 className="text-5xl sm:text-7xl xl:text-[92px] font-black leading-[0.9] tracking-[-4px] uppercase">
                BUILT TO
                <br />
                <span className="text-[#d9ff3f]">MOVE</span>
                <br />
                MADE TO
                <br />
                STAND OUT.
              </h1>

              <p className="text-neutral-400 text-sm sm:text-base leading-7 max-w-md mt-8">
                Curated deadstock icons and modern street silhouettes. Engineered
                for daily motion, verified for collectors.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="bg-[#d9ff3f] text-black font-extrabold px-8 py-4 rounded-full text-xs tracking-[2px] uppercase hover:bg-white transition"
                >
                  Explore Collection ↗
                </a>
                <a
                  href="#about"
                  className="border border-white/20 text-white font-semibold px-8 py-4 rounded-full text-xs tracking-[2px] uppercase hover:border-[#d9ff3f] hover:text-[#d9ff3f] transition"
                >
                  Our Story
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 mt-12">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-[2px] text-neutral-500 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div
              onClick={() => setActiveProduct(products[0])}
              className="relative flex-1 min-h-[420px] rounded-[32px] overflow-hidden bg-[#151515] border border-white/10 group cursor-pointer"
            >
              <div className="absolute top-5 left-5 z-10 bg-black/75 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full">
                <span className="text-[10px] font-bold tracking-[2px] uppercase text-[#d9ff3f]">
                  Spotlight Silhouette
                </span>
              </div>

              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1200"
                alt="Air Jordan 1 High OG"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />

              <div className="absolute bottom-5 left-5 right-5 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] tracking-[2px] uppercase text-neutral-400">
                    01 / Archive Edition
                  </p>
                  <h2 className="text-lg font-bold mt-0.5">
                    Air Jordan 1 High OG
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-xl font-black text-[#d9ff3f]">$180</span>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                    In Stock
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#151515] border border-white/10 rounded-[28px] p-6 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="text-[10px] uppercase tracking-[3px] text-[#d9ff3f]">
                    Next Drop Countdown
                  </p>
                  <span className="text-[10px] font-mono font-bold bg-white/10 px-2 py-0.5 rounded text-white">
                    {formatCountdown(secondsLeft)}
                  </span>
                </div>
                <p className="text-sm font-bold mt-1.5">
                  Dunk Low &ldquo;Midnight Volt&rdquo; — Friday 10:00 AM
                </p>
              </div>
              <a
                href="#collection"
                className="shrink-0 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center font-bold hover:bg-[#d9ff3f] transition"
              >
                ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="px-6 md:px-16 py-24">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-10 gap-6">
          <div>
            <p className="text-[10px] font-bold tracking-[4px] text-[#d9ff3f] uppercase mb-3">
              Curated Rotation
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-[-2px] uppercase">
              THE COLLECTION
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search silhouette or colorway..."
              className="bg-[#121212] border border-white/15 rounded-full px-5 py-2.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#d9ff3f] min-w-[240px]"
            />

            <div className="flex flex-wrap gap-2">
              {filterTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2.5 rounded-full text-[10px] font-extrabold tracking-[2px] uppercase transition cursor-pointer ${selectedTag === tag
                      ? "bg-[#d9ff3f] text-black"
                      : "bg-[#121212] text-neutral-400 border border-white/10 hover:text-white"
                    }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-[#121212] border border-white/10 rounded-[28px] p-14 text-center">
            <p className="text-lg font-bold">No matching silhouettes found.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedTag("ALL");
                setSearchQuery("");
              }}
              className="mt-4 bg-[#d9ff3f] text-black font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-[2px] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setActiveProduct}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </section>

      <section id="lookbook" className="px-6 md:px-16 pb-24">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-10 gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[4px] text-[#d9ff3f] uppercase mb-3">
              Visual Journal
            </p>
            <h2 className="text-3xl md:text-5xl font-black tracking-[-2px] uppercase">
              STREET LOOKBOOK
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[2px] text-neutral-400">
            Shot on location — 2026
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {lookbook.map((item) => (
            <div
              key={item.id}
              className={`${item.span} relative h-[380px] sm:h-[460px] rounded-[32px] overflow-hidden border border-white/10 group`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 flex justify-between items-end">
                <div>
                  <p className="text-[10px] tracking-[3px] uppercase text-[#d9ff3f]">
                    {item.subtitle}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-[-1px] mt-1">
                    {item.title}
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-sm group-hover:bg-[#d9ff3f] group-hover:text-black transition">
                  ↗
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item) => (
            <div
              key={item.number}
              className="bg-[#121212] border border-white/10 rounded-[28px] p-8 flex flex-col justify-between hover:border-white/25 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-[3px] text-[#d9ff3f]">
                  {item.number}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/20" />
              </div>

              <div className="mt-10">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-6 mt-3">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 md:px-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden bg-[#121212] border border-white/10">
          <div className="lg:col-span-6 h-[380px] lg:h-[540px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1000"
              alt="Sneaker craftsmanship"
              className="w-full h-full object-cover hover:scale-105 transition duration-700"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center p-8 sm:p-12 md:p-16">
            <p className="text-[10px] font-bold tracking-[4px] uppercase text-[#d9ff3f] mb-5">
              Beyond The Ordinary
            </p>

            <h2 className="text-4xl md:text-6xl font-black tracking-[-2px] leading-[0.95] uppercase">
              MORE THAN
              <br />
              JUST A SHOE.
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base leading-7 mt-6 max-w-md">
              Great sneakers are wearable architecture. Every stitch, midsole
              cushion, and colorway tells a story of sport, music, and street
              individuality.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#collection"
                className="bg-white text-black font-extrabold text-xs uppercase tracking-[2px] px-7 py-4 rounded-full hover:bg-[#d9ff3f] transition"
              >
                Discover Our Story ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-16 pb-24">
        <div className="rounded-[32px] bg-[#d9ff3f] text-black px-8 sm:px-12 md:px-16 py-14 md:py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-extrabold tracking-[4px] uppercase mb-3">
              Private Access List
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-[-2px] uppercase leading-[0.95]">
              NEVER MISS A DROP.
            </h2>
            <p className="text-sm font-medium leading-6 mt-4 text-black/80">
              Get early raffle links, member-only restocks, and private archive
              releases delivered straight to your inbox.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            <form
              onSubmit={handleNewsletterSubmit}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter your email"
                className="bg-black/10 border border-black/20 placeholder:text-black/60 text-black text-xs font-semibold px-6 py-4 rounded-full focus:outline-none focus:border-black min-w-[260px]"
              />
              <button
                type="submit"
                className="bg-black text-white text-xs font-extrabold uppercase tracking-[2px] px-8 py-4 rounded-full hover:bg-neutral-800 transition cursor-pointer"
              >
                Join Vault ↗
              </button>
            </form>
            {subscribedEmail && (
              <p className="text-xs font-bold mt-3 text-black">
                ✓ {subscribedEmail} added to the Private Access List.
              </p>
            )}
          </div>
        </div>
      </section>

      <footer className="px-6 md:px-16 pt-16 pb-10 border-t border-white/10 bg-[#080808]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-black tracking-[-2px] flex items-center gap-2">
              <span>KICKS</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#d9ff3f]" />
            </h2>
            <p className="text-xs text-neutral-400 mt-4 max-w-xs leading-6">
              A modern sneaker destination dedicated to authentic street
              classics, limited editions, and everyday movement.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-[2px] mb-5 text-white">
                  {col.title}
                </h3>

                <div className="flex flex-col gap-3 text-xs text-neutral-400">
                  {col.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="hover:text-[#d9ff3f] transition"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-[10px] tracking-[2px] text-neutral-500 uppercase">
          <p>© 2026 KICKS. All Rights Reserved.</p>
          <p>Designed For The Culture.</p>
        </div>
      </footer>

      <QuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        checkoutDone={checkoutDone}
        confirmedDetails={confirmedDetails}
      />
    </main>
  );
}