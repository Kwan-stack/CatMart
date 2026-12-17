import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Page =
  | "home"
  | "login"
  | "register"
  | "marketplace"
  | "details"
  | "create"
  | "messages"
  | "listings"
  | "transactions"
  | "profile"
  | "edit-profile"
  | "favorites";

type ListingType = "For Sale" | "For Exchange" | "Free / Giveaway";
type Condition = "New" | "Like New" | "Good" | "Fair";
type ListingStatus = "Active" | "Pending" | "Reserved" | "Sold" | "Unavailable";
type TransactionStatus = "Pending" | "Accepted" | "Rejected" | "Completed" | "Cancelled";

type Listing = {
  id: number;
  title: string;
  price: number;
  type: ListingType;
  category: string;
  condition: Condition;
  seller: string;
  sellerId: string;
  image: string;
  description: string;
  notes?: string;
  exchangeFor?: string;
  posted: string;
  status: ListingStatus;
  inquiries: number;
};

type Transaction = {
  id: number;
  listingId: number;
  listing: string;
  otherParty: string;
  role: "Buying" | "Selling";
  type: ListingType;
  date: string;
  status: TransactionStatus;
  offer?: string;
};

type Conversation = {
  id: number;
  person: string;
  initials: string;
  listingId: number;
  listing: string;
  updated: string;
  messages: { from: "me" | "them"; text: string; time: string }[];
};

type User = {
  name: string;
  email: string;
  college: string;
  year: string;
  bio: string;
  joined: string;
};

const CATEGORIES = [
  "Books and References",
  "School Supplies",
  "Laboratory Equipment",
  "Uniforms and Gowns",
  "Electronics",
  "Dorm Essentials",
];

const photos = {
  desk: "https://images.unsplash.com/photo-1761821170104-ccd3e3e21318?auto=format&fit=crop&w=1400&q=85",
  calc: "https://images.unsplash.com/photo-1516201580490-33550d32de5c?auto=format&fit=crop&w=900&q=80",
  books:
    "https://images.unsplash.com/photo-1764096535068-0e9f652e03f6?auto=format&fit=crop&w=900&q=80",
  booksStack:
    "https://images.unsplash.com/photo-1776278705079-b2090290994e?auto=format&fit=crop&w=900&q=80",
  stationery:
    "https://images.unsplash.com/photo-1791739915519-fd9ce929d183?auto=format&fit=crop&w=900&q=80",
  gown: "https://images.unsplash.com/photo-1748404456470-b196ea619d1e?auto=format&fit=crop&w=900&q=80",
  tools:
    "https://images.unsplash.com/photo-1746221331496-a87689fc8eb9?auto=format&fit=crop&w=900&q=80",
  uniform:
    "https://images.unsplash.com/photo-1632242219583-052add7c4d47?auto=format&fit=crop&w=900&q=80",
  study:
    "https://images.unsplash.com/photo-1762318953799-918e21d1fec4?auto=format&fit=crop&w=900&q=80",
  laptop:
    "https://images.unsplash.com/photo-1769794371055-54436b54577e?auto=format&fit=crop&w=900&q=80",
  laptopPhilippines:
    "https://images.unsplash.com/photo-1572197491557-5b1a2c767c7b?auto=format&fit=crop&w=900&q=80",
  iliganCampus:
    "https://images.unsplash.com/photo-1648604906986-8dcc85e94906?auto=format&fit=crop&w=1400&q=85",
};

const INITIAL_LISTINGS: Listing[] = [
  {
    id: 1,
    title: "Calculus Early Transcendentals Textbook",
    price: 350,
    type: "For Sale",
    category: "Books and References",
    condition: "Good",
    seller: "Jamie Santos",
    sellerId: "jamie",
    image: photos.books,
    description:
      "Complete 8th edition with clean pages. A few useful notes in pencil on selected chapters. Perfect for Math 101 and engineering calculus.",
    notes: "Can meet at the library or CED lobby.",
    posted: "Today",
    status: "Active",
    inquiries: 4,
  },
  {
    id: 2,
    title: "Scientific Calculator Casio FX-991ES Plus",
    price: 450,
    type: "For Sale",
    category: "Electronics",
    condition: "Like New",
    seller: "Miguel Reyes",
    sellerId: "miguel",
    image: photos.calc,
    description:
      "Authentic Casio scientific calculator in excellent condition. All keys and solar panel work properly. Includes protective case.",
    notes: "Test before purchase. Campus meetup only.",
    posted: "Yesterday",
    status: "Active",
    inquiries: 7,
  },
  {
    id: 3,
    title: "Laboratory Gown",
    price: 200,
    type: "For Sale",
    category: "Laboratory Equipment",
    condition: "Good",
    seller: "Jordan Seller",
    sellerId: "demo-seller",
    image: photos.gown,
    description:
      "White laboratory gown, medium size. Freshly washed and ready to use for chemistry laboratory classes.",
    posted: "2 days ago",
    status: "Active",
    inquiries: 2,
  },
  {
    id: 4,
    title: "Engineering Drawing Set",
    price: 180,
    type: "For Sale",
    category: "School Supplies",
    condition: "Good",
    seller: "Daniel Cruz",
    sellerId: "daniel",
    image: photos.tools,
    description:
      "Complete drawing set with compass, dividers, triangles, and technical pens. Great starter set for engineering students.",
    posted: "3 days ago",
    status: "Active",
    inquiries: 5,
  },
  {
    id: 5,
    title: "Programming Fundamentals Book",
    price: 250,
    type: "For Sale",
    category: "Books and References",
    condition: "Like New",
    seller: "Alex Mendoza",
    sellerId: "me",
    image: photos.booksStack,
    description:
      "Introductory programming reference covering C and problem solving. No missing pages and almost no markings.",
    posted: "4 days ago",
    status: "Active",
    inquiries: 3,
  },
  {
    id: 6,
    title: "Used College Uniform",
    price: 150,
    type: "For Sale",
    category: "Uniforms and Gowns",
    condition: "Fair",
    seller: "Sophia Garcia",
    sellerId: "sophia",
    image: photos.uniform,
    description:
      "Women’s college uniform, medium size. Still presentable, with minor signs of regular use.",
    posted: "5 days ago",
    status: "Active",
    inquiries: 1,
  },
  {
    id: 7,
    title: "Drafting Table Equipment",
    price: 500,
    type: "For Sale",
    category: "School Supplies",
    condition: "Good",
    seller: "Daniel Cruz",
    sellerId: "daniel",
    image: photos.stationery,
    description:
      "T-square, adjustable triangle, and scale rulers sold as one set. Ideal for architecture and drafting subjects.",
    posted: "1 week ago",
    status: "Active",
    inquiries: 6,
  },
  {
    id: 8,
    title: "Dorm Electric Fan",
    price: 350,
    type: "For Sale",
    category: "Dorm Essentials",
    condition: "Good",
    seller: "Jamie Santos",
    sellerId: "jamie",
    image: photos.laptop,
    description:
      "Compact desk fan with three speeds. Quiet enough for studying and perfect for a small dorm room.",
    posted: "1 week ago",
    status: "Active",
    inquiries: 4,
  },
  {
    id: 9,
    title: "Old Reference Books Bundle",
    price: 0,
    type: "Free / Giveaway",
    category: "Books and References",
    condition: "Fair",
    seller: "Miguel Reyes",
    sellerId: "miguel",
    image: photos.booksStack,
    description:
      "A bundle of general education reference books. Some have highlights, but all are complete and useful.",
    posted: "1 week ago",
    status: "Active",
    inquiries: 9,
  },
  {
    id: 10,
    title: "Architecture Drawing Materials",
    price: 0,
    type: "For Exchange",
    category: "School Supplies",
    condition: "Good",
    seller: "Sophia Garcia",
    sellerId: "sophia",
    image: photos.stationery,
    description:
      "Assorted markers, mechanical pencils, and drafting accessories. Looking to exchange for watercolor supplies.",
    exchangeFor: "Watercolor set, brushes, or similar art supplies",
    posted: "2 weeks ago",
    status: "Active",
    inquiries: 3,
  },
  {
    id: 11,
    title: "USB-C Study Lamp",
    price: 220,
    type: "For Sale",
    category: "Dorm Essentials",
    condition: "Like New",
    seller: "Daniel Cruz",
    sellerId: "daniel",
    image: photos.desk,
    description: "Adjustable LED desk lamp with three brightness levels. USB-C cable included.",
    posted: "2 weeks ago",
    status: "Active",
    inquiries: 2,
  },
  {
    id: 12,
    title: "Laptop Sleeve 14-inch",
    price: 0,
    type: "Free / Giveaway",
    category: "Electronics",
    condition: "Good",
    seller: "Jamie Santos",
    sellerId: "jamie",
    image: photos.laptopPhilippines,
    description:
      "Padded charcoal laptop sleeve. Giving away because I upgraded to a larger laptop.",
    posted: "3 weeks ago",
    status: "Active",
    inquiries: 5,
  },
];

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    person: "Miguel Reyes",
    initials: "MR",
    listingId: 2,
    listing: "Scientific Calculator Casio FX-991ES Plus",
    updated: "10:24 AM",
    messages: [
      { from: "me", text: "Hi! Is the calculator still available?", time: "10:14 AM" },
      {
        from: "them",
        text: "Yes! It is still available. It is in good condition.",
        time: "10:17 AM",
      },
      { from: "me", text: "Can we meet somewhere inside IIT?", time: "10:20 AM" },
      { from: "them", text: "Sure! We can arrange a meetup near the library.", time: "10:24 AM" },
    ],
  },
  {
    id: 2,
    person: "Sophia Garcia",
    initials: "SG",
    listingId: 3,
    listing: "Laboratory Gown",
    updated: "Yesterday",
    messages: [
      { from: "me", text: "Hello, may I ask for the gown measurements?", time: "4:10 PM" },
      {
        from: "them",
        text: "It fits a medium comfortably. I can send exact measurements later.",
        time: "4:22 PM",
      },
    ],
  },
  {
    id: 3,
    person: "Jamie Santos",
    initials: "JS",
    listingId: 1,
    listing: "Calculus Textbook",
    updated: "Monday",
    messages: [
      { from: "them", text: "Hi Alex, are you still interested in the book?", time: "9:03 AM" },
      { from: "me", text: "Yes, I will confirm my schedule this afternoon.", time: "9:18 AM" },
    ],
  },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 1,
    listingId: 2,
    listing: "Scientific Calculator Casio FX-991ES Plus",
    otherParty: "Miguel Reyes",
    role: "Buying",
    type: "For Sale",
    date: "May 18, 2025",
    status: "Accepted",
  },
  {
    id: 2,
    listingId: 5,
    listing: "Programming Fundamentals Book",
    otherParty: "Patricia Lim",
    role: "Selling",
    type: "For Sale",
    date: "May 17, 2025",
    status: "Pending",
  },
  {
    id: 3,
    listingId: 10,
    listing: "Architecture Drawing Materials",
    otherParty: "Sophia Garcia",
    role: "Buying",
    type: "For Exchange",
    date: "May 12, 2025",
    status: "Pending",
    offer: "A complete watercolor starter set",
  },
  {
    id: 4,
    listingId: 5,
    listing: "Discrete Mathematics Notes",
    otherParty: "Kris Tan",
    role: "Selling",
    type: "Free / Giveaway",
    date: "April 28, 2025",
    status: "Completed",
  },
];

const DEFAULT_USER: User = {
  name: "Alex Mendoza",
  email: "alex.mendoza@g.msuiit.edu.ph",
  college: "College of Computer Studies",
  year: "3rd Year",
  bio: "Computer Science student. I usually meet near the library or CCS building.",
  joined: "August 2024",
};

const DEMO_BUYER: User = {
  name: "Taylor Buyer",
  email: "buyer@g.msuiit.edu.ph",
  college: "College of Computer Studies",
  year: "2nd Year",
  bio: "Demo buyer account for showcasing the CatMart marketplace.",
  joined: "December 2026",
};

const DEMO_SELLER: User = {
  name: "Jordan Seller",
  email: "seller@g.msuiit.edu.ph",
  college: "College of Engineering",
  year: "3rd Year",
  bio: "Demo seller account for showcasing listing management.",
  joined: "December 2026",
};

const useStoredState = <T,>(key: string, initial: T) => {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      queueMicrotask(() => window.dispatchEvent(new Event("catmart-storage-error")));
    }
  }, [key, value]);
  return [value, setValue] as const;
};

function Button({
  children,
  kind = "primary",
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: {
  children: React.ReactNode;
  kind?: "primary" | "secondary" | "ghost" | "danger" | "yellow";
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${kind} ${className}`}
    >
      {children}
    </button>
  );
}

function Avatar({ name, large = false }: { name: string; large?: boolean }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
  return <span className={`avatar ${large ? "avatar-large" : ""}`}>{initials}</span>;
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
      <path d="M8 9h8M8 13h5" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
    </svg>
  );
}

function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "maroon" | "yellow" | "green" | "neutral" | "red";
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function Field({
  label,
  error,
  required = false,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="field">
      <span>
        {label}{required && <span className="required-mark" aria-hidden="true"> *</span>}
      </span>
      {children}
      {error && <small className="field-error" role="alert">{error}</small>}
    </label>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const initialTarget = dialogRef.current?.querySelector<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    (initialTarget ?? dialogRef.current)?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onCloseRef.current();
      }
      if (event.key !== "Tab") return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!items?.length) {
        event.preventDefault();
        dialogRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
        event.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previous?.isConnected) previous.focus();
    };
  }, []);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        <div className="modal-head">
          <h3 id="modal-title">{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

function App() {
  const [page, setPage] = useState<Page>("home");
  const [marketplacePreset, setMarketplacePreset] = useState({
    category: "All categories",
    type: "All types",
  });
  const [loggedIn, setLoggedIn] = useStoredState("catmart-auth", false);
  const [user, setUser] = useStoredState<User>("catmart-user", DEFAULT_USER);
  const [listings, setListings] = useStoredState<Listing[]>("catmart-listings", INITIAL_LISTINGS);
  const [favorites, setFavorites] = useStoredState<number[]>("catmart-favorites", [1, 3]);
  const [transactions, setTransactions] = useStoredState<Transaction[]>(
    "catmart-transactions",
    INITIAL_TRANSACTIONS,
  );
  const [conversations, setConversations] = useStoredState<Conversation[]>(
    "catmart-conversations",
    INITIAL_CONVERSATIONS,
  );
  const [notifications, setNotifications] = useStoredState("catmart-notifications", [
    { id: 1, text: "Your listing received a new inquiry.", time: "10 min ago", read: false },
    { id: 2, text: "A student requested your programming book.", time: "1 hr ago", read: false },
    { id: 3, text: "Your calculator request was accepted.", time: "Yesterday", read: true },
    { id: 4, text: "You received a new message from Sophia.", time: "Yesterday", read: true },
  ]);
  const [selectedId, setSelectedId] = useState(2);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeConversation, setActiveConversation] = useState(1);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const handleStorageError = () =>
      setToast("Browser storage is full. Changes may be lost when you refresh.");
    window.addEventListener("catmart-storage-error", handleStorageError);
    return () => window.removeEventListener("catmart-storage-error", handleStorageError);
  }, []);

  const navigate = (
    next: Page,
    restricted = false,
    preset: Partial<typeof marketplacePreset> = {},
  ) => {
    setMarketplacePreset({
      category: preset.category || "All categories",
      type: preset.type || "All types",
    });
    if (restricted && !loggedIn) {
      setPage("login");
      setToast("Please log in to continue.");
    } else {
      setPage(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileOpen(false);
    setNotifyOpen(false);
  };

  const openListing = (id: number) => {
    setSelectedId(id);
    navigate("details");
  };
  const toggleFavorite = (id: number) => {
    if (!loggedIn) return navigate("login");
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    setToast(favorites.includes(id) ? "Removed from favorites." : "Saved to favorites.");
  };
  const logout = () => {
    setLoggedIn(false);
    setPage("home");
    setToast("You have been logged out.");
  };

  const publishListing = (listing: Listing) => {
    const existing = editingId ? listings.find((item) => item.id === editingId) : undefined;
    if (existing?.status === "Sold" || existing?.status === "Unavailable") {
      setEditingId(null);
      setToast("Sold or unavailable listings are locked and cannot be edited.");
      navigate("listings");
      return;
    }
    setListings((current) =>
      editingId
        ? current.map((item) => (item.id === editingId ? listing : item))
        : [listing, ...current],
    );
    setEditingId(null);
    setToast(editingId ? "Listing updated successfully." : "Your listing is now live.");
    navigate("listings");
  };

  const deleteListing = (id: number) => {
    if (confirm("Delete this listing? This action cannot be undone.")) {
      setListings((current) => current.filter((listing) => listing.id !== id));
      setFavorites((current) => current.filter((favorite) => favorite !== id));
      setToast("Listing deleted.");
    }
  };

  const updateListingStatus = (id: number, status: ListingStatus) => {
    const listing = listings.find((item) => item.id === id);
    if (!listing || listing.status === "Sold" || listing.status === "Unavailable") {
      setToast("Sold and unavailable listings are locked.");
      return;
    }
    setListings((current) =>
      current.map((listing) => (listing.id === id ? { ...listing, status } : listing)),
    );
    if (status === "Sold" || status === "Unavailable") {
      setFavorites((current) => current.filter((favorite) => favorite !== id));
    }
    setToast(`Listing marked as ${status.toLowerCase()}.`);
  };

  const signInDemo = (role: "buyer" | "seller") => {
    const isBuyer = role === "buyer";
    setUser(isBuyer ? DEMO_BUYER : DEMO_SELLER);
    setLoggedIn(true);
    if (isBuyer) {
      if (!localStorage.getItem("catmart-demo-seeded")) {
        setFavorites((current) => current.includes(3) ? current : [...current, 3]);
        localStorage.setItem("catmart-demo-seeded", "true");
      }
      setToast("Signed in as the demo buyer. Check Favorites to start the showcase.");
      navigate("favorites");
    } else {
      setListings((current) => current.map((listing) => listing.id === 3
        ? { ...listing, seller: DEMO_SELLER.name, sellerId: "demo-seller" }
        : listing));
      setToast("Signed in as the demo seller. Update the laboratory gown listing status.");
      navigate("listings");
    }
  };

  const addNotification = (text: string) =>
    setNotifications((current) => [
      { id: Date.now(), text, time: "Just now", read: false },
      ...current,
    ]);

  const startConversation = (listing: Listing) => {
    const existing = conversations.find((conversation) => conversation.listingId === listing.id);
    if (existing) setActiveConversation(existing.id);
    else {
      const created: Conversation = {
        id: Date.now(),
        person: listing.seller,
        initials: listing.seller
          .split(" ")
          .map((n) => n[0])
          .join(""),
        listingId: listing.id,
        listing: listing.title,
        updated: "Now",
        messages: [
          {
            from: "me",
            text: `Hi! I'm interested in your ${listing.title}. Is it still available?`,
            time: "Now",
          },
        ],
      };
      setConversations((current) => [created, ...current]);
      setActiveConversation(created.id);
    }
    navigate("messages", true);
  };

  const submitRequest = (listing: Listing, offer?: string) => {
    const request: Transaction = {
      id: Date.now(),
      listingId: listing.id,
      listing: listing.title,
      otherParty: listing.seller,
      role: "Buying",
      type: listing.type,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: "Pending",
      offer,
    };
    setTransactions((current) => [request, ...current]);
    addNotification(`Request sent to ${listing.seller}.`);
    setToast("Request submitted. Track it under My Transactions.");
  };

  const renderPage = () => {
    switch (page) {
      case "home":
        return (
          <HomePage
            navigate={navigate}
            listings={listings}
            openListing={openListing}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        );
      case "login":
        return <LoginPage setLoggedIn={setLoggedIn} navigate={navigate} setToast={setToast} signInDemo={signInDemo} />;
      case "register":
        return <RegisterPage setUser={setUser} navigate={navigate} setToast={setToast} />;
      case "marketplace":
        return (
          <MarketplacePage
            key={`${marketplacePreset.category}:${marketplacePreset.type}`}
            listings={listings}
            openListing={openListing}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            initialCategory={marketplacePreset.category}
            initialType={marketplacePreset.type}
          />
        );
      case "details": {
        const listing = listings.find((item) => item.id === selectedId) || listings[0];
        return (
          <DetailsPage
            listing={listing}
            listings={listings}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            openListing={openListing}
            startConversation={startConversation}
            submitRequest={submitRequest}
            navigate={navigate}
            setToast={setToast}
          />
        );
      }
      case "create":
        return (
          <ListingForm
            owner={user}
            listing={editingId ? listings.find((item) => item.id === editingId) : undefined}
            publish={publishListing}
            cancel={() => {
              setEditingId(null);
              navigate("listings");
            }}
          />
        );
      case "messages":
        return (
          <MessagesPage
            conversations={conversations}
            setConversations={setConversations}
            activeId={activeConversation}
            setActiveId={setActiveConversation}
          />
        );
      case "listings":
        return (
          <MyListingsPage
            listings={listings.filter((listing) => listing.sellerId === (user.email === DEMO_SELLER.email ? "demo-seller" : "me"))}
            transactions={transactions}
            edit={(id: number) => {
              setEditingId(id);
              navigate("create", true);
            }}
            deleteListing={deleteListing}
            updateStatus={updateListingStatus}
            navigate={navigate}
          />
        );
      case "transactions":
        return (
          <TransactionsPage
            transactions={transactions}
            setTransactions={setTransactions}
            setListings={setListings}
            setFavorites={setFavorites}
            listings={listings}
            addNotification={addNotification}
            setToast={setToast}
            startConversation={startConversation}
          />
        );
      case "profile":
        return <ProfilePage user={user} listings={listings} navigate={navigate} logout={logout} />;
      case "edit-profile":
        return (
          <EditProfilePage
            user={user}
            save={(updated: User) => {
              setUser(updated);
              setToast("Profile updated successfully.");
              navigate("profile");
            }}
            cancel={() => navigate("profile")}
          />
        );
      case "favorites":
        return (
          <FavoritesPage
            listings={listings.filter((listing) => favorites.includes(listing.id))}
            openListing={openListing}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            navigate={navigate}
          />
        );
    }
  };

  const restrictedPages: Page[] = [
    "create",
    "messages",
    "listings",
    "transactions",
    "profile",
    "edit-profile",
    "favorites",
  ];
  useEffect(() => {
    if (!loggedIn && restrictedPages.includes(page)) setPage("login");
  }, [loggedIn, page]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav
        page={page}
        loggedIn={loggedIn}
        user={user}
        navigate={navigate}
        notifications={notifications}
        setNotifications={setNotifications}
        notifyOpen={notifyOpen}
        setNotifyOpen={setNotifyOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        logout={logout}
        messageCount={
          conversations.filter((conversation) => conversation.messages.at(-1)?.from === "them")
            .length
        }
      />
      <main id="main-content" tabIndex={-1}>{renderPage()}</main>
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      <Footer navigate={navigate} />
    </div>
  );
}

function Nav({
  page,
  loggedIn,
  user,
  navigate,
  notifications,
  setNotifications,
  notifyOpen,
  setNotifyOpen,
  mobileOpen,
  setMobileOpen,
  logout,
  messageCount,
}: any) {
  const unread = notifications.filter((notification: any) => !notification.read).length;
  const openHowItWorks = () => {
    navigate("home");
    window.setTimeout(() => {
      document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };
  const links: [string, Page, boolean][] = loggedIn
    ? [
        ["Home", "home", false],
        ["Marketplace", "marketplace", false],
        ["My Listings", "listings", true],
        ["Favorites", "favorites", true],
      ]
    : [
        ["Home", "home", false],
        ["Marketplace", "marketplace", false],
        ["How It Works", "home", false],
      ];
  useEffect(() => {
    if (!notifyOpen && !mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNotifyOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [notifyOpen, mobileOpen, setNotifyOpen, setMobileOpen]);
  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <button className="wordmark nav-wordmark" onClick={() => navigate("home")}>
          <img src="/catmart-logo.png" alt="" />
          CatMart
        </button>
        <div id="primary-navigation" className={`nav-links ${mobileOpen ? "nav-open" : ""}`}>
          {links.map(([label, target, restricted]) => (
            <button
              key={label}
              className={page === target ? "nav-active" : ""}
              aria-current={page === target ? "page" : undefined}
              onClick={() =>
                label === "How It Works" ? openHowItWorks() : navigate(target, restricted)
              }
            >
              {label}
            </button>
          ))}
          {loggedIn && (
            <button
              className={page === "transactions" ? "nav-active" : ""}
              aria-current={page === "transactions" ? "page" : undefined}
              onClick={() => navigate("transactions", true)}
            >
              Transactions
            </button>
          )}
          {loggedIn && (
            <div className="mobile-nav-actions">
              <button
                className={page === "create" ? "nav-active" : ""}
                aria-current={page === "create" ? "page" : undefined}
                onClick={() => navigate("create", true)}
              >
                Sell an Item
              </button>
              <button
                className={page === "messages" ? "nav-active" : ""}
                aria-current={page === "messages" ? "page" : undefined}
                onClick={() => navigate("messages", true)}
              >
                Messages
              </button>
              <button
                className={page === "profile" ? "nav-active" : ""}
                aria-current={page === "profile" ? "page" : undefined}
                onClick={() => navigate("profile", true)}
              >
                Profile
              </button>
              <button onClick={logout}>Log out</button>
            </div>
          )}
        </div>
        <div className="nav-actions">
          {loggedIn ? (
            <>
              <button
                className={`nav-icon-button ${messageCount > 0 ? "has-alert" : ""} ${
                  page === "messages" ? "active" : ""
                }`}
                onClick={() => navigate("messages", true)}
                aria-label={`${messageCount} unread messages`}
                title="Messages"
              >
                <MessageIcon />
                {messageCount > 0 && <b>{messageCount}</b>}
              </button>
              <div className="notification-wrap">
                <button
                  className={`nav-icon-button ${unread > 0 ? "has-alert" : ""}`}
                  onClick={() => setNotifyOpen(!notifyOpen)}
                  aria-label={`${unread} unread notifications`}
                  aria-expanded={notifyOpen}
                  aria-controls="notification-panel"
                  title="Notifications"
                >
                  <BellIcon />
                  {unread > 0 && <b>{unread}</b>}
                </button>
                {notifyOpen && (
                  <div id="notification-panel" className="notification-panel" role="region" aria-label="Notifications">
                    <div className="panel-heading">
                      <strong>Notifications</strong>
                      <button
                        onClick={() =>
                          setNotifications((items: any[]) =>
                            items.map((item) => ({ ...item, read: true })),
                          )
                        }
                      >
                        Mark all read
                      </button>
                    </div>
                    {notifications.map((item: any) => (
                      <button
                        key={item.id}
                        className={`notification-item ${!item.read ? "unread" : ""}`}
                        onClick={() =>
                          setNotifications((items: any[]) =>
                            items.map((note) =>
                              note.id === item.id ? { ...note, read: true } : note,
                            ),
                          )
                        }
                      >
                        <span>{item.text}</span>
                        <small>{item.time}</small>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                className={`profile-chip ${page === "profile" ? "active" : ""}`}
                aria-current={page === "profile" ? "page" : undefined}
                onClick={() => navigate("profile", true)}
              >
                <Avatar name={user.name} />
                <span>{user.name.split(" ")[0]}</span>
              </button>
              <Button onClick={() => navigate("create", true)}>Sell an Item</Button>
            </>
          ) : (
            <>
              <Button kind="ghost" onClick={() => navigate("login")}>
                Log in
              </Button>
              <Button onClick={() => navigate("register")}>Get Started</Button>
            </>
          )}
          <button
            className="menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
    </header>
  );
}

function HomePage({ navigate, listings, openListing, toggleFavorite, favorites }: any) {
  const testimonials = [
    {
      quote:
        "I found the exact engineering reference I needed for less than half the bookstore price—and met the seller right outside the library.",
      name: "Patricia Lim",
      detail: "Civil Engineering · 3rd Year",
    },
    {
      quote:
        "Selling my old calculator took one afternoon. CatMart feels more trustworthy because every conversation stays within our student community.",
      name: "Kris Tan",
      detail: "Computer Science · 2nd Year",
    },
    {
      quote:
        "Instead of throwing away my drafting materials, I exchanged them with an architecture student who could actually use them.",
      name: "Nina Flores",
      detail: "Architecture · 4th Year",
    },
  ];
  const [testimonial, setTestimonial] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setTestimonial((current) => (current + 1) % testimonials.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  const moveTestimonial = (direction: number) =>
    setTestimonial((current) => (current + direction + testimonials.length) % testimonials.length);

  return (
    <div className="editorial-home">
      <section className="editorial-hero">
        <div className="hero container">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span>MSU–IIT / ILIGAN CITY</span>
              <span>STUDENT MARKET / 2026</span>
            </div>
            <h1>
              BUY
              <br />
              SELL
              <br />
              <mark>EXCHANGE</mark>
            </h1>
            <p>
              Give unused items a second life. Find affordable academic materials and connect
              directly with fellow MSU-IIT students.
            </p>
            <div className="button-row">
              <Button kind="yellow" onClick={() => navigate("marketplace")}>
                Explore Marketplace
              </Button>
              <button className="hero-text-link" onClick={() => navigate("create", true)}>
                Start selling <span>↗</span>
              </button>
            </div>
            <div className="trust-line">
              <span>STUDENT-FOCUSED</span>
              <span>CAMPUS MEETUPS</span>
              <span>NO PLATFORM FEES</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <img
                src="/msu-iit-campus-hero.jpg"
                alt="Students gathered in the illuminated MSU-IIT campus courtyard"
              />
            </div>
            <div className="hero-index">
              <strong>{listings.filter((item: Listing) => item.status === "Active").length.toLocaleString()}</strong>
              <span>ACTIVE STUDENT LISTINGS</span>
            </div>
            <span className="hero-vertical-label">MARKETPLACE / COMMUNITY / CAMPUS</span>
          </div>
        </div>
      </section>

      <section className="section container editorial-listings">
        <SectionHead
          eyebrow="01 / FRESH ON CAMPUS"
          title="Recently listed"
          action={
            <button className="text-link" onClick={() => navigate("marketplace")}>
              VIEW ALL LISTINGS ↗
            </button>
          }
        />
        <div className="product-grid home-grid">
          {listings
            .filter((listing: Listing) => listing.status === "Active")
            .slice(0, 4)
            .map((listing: Listing) => (
              <ProductCard
                key={listing.id}
                listing={listing}
                openListing={openListing}
                toggleFavorite={toggleFavorite}
                saved={favorites.includes(listing.id)}
              />
            ))}
        </div>
      </section>

      <section className="section category-section editorial-categories">
        <div className="category-watermark" aria-hidden="true">
          CAT
        </div>
        <div className="container">
          <SectionHead
            eyebrow="02 / BROWSE BY NEED"
            title="Objects for student life."
            subtitle="From first-year essentials to graduation day."
          />
          <div className="category-grid">
            {CATEGORIES.map((category, index) => (
              <button
                key={category}
                onClick={() => navigate("marketplace", false, { category })}
              >
                <span className="category-number">0{index + 1}</span>
                <strong>{category}</strong>
                <span>EXPLORE ↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section container how-section editorial-how">
        <div className="how-intro">
          <SectionHead eyebrow="03 / SIMPLE AND LOCAL" title="Three steps. Zero friction." />
        </div>
        <div className="steps">
          {[
            [
              "01",
              "Find what you need",
              "Browse useful listings posted by fellow students across campus.",
            ],
            ["02", "Connect directly", "Message sellers and discuss the item without a middleman."],
            [
              "03",
              "Meet and exchange",
              "Arrange a safe campus meetup and complete your transaction.",
            ],
          ].map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <div className="container testimonial-grid">
          <div className="testimonial-label">
            <span>04 / STUDENT VOICES</span>
            <strong>
              Real trades.
              <br />
              Real campus.
            </strong>
          </div>
          <div className="testimonial-slider" aria-live="polite">
            <span className="quote-mark">“</span>
            <blockquote key={testimonial}>{testimonials[testimonial].quote}</blockquote>
            <div className="testimonial-meta">
              <div>
                <strong>{testimonials[testimonial].name}</strong>
                <span>{testimonials[testimonial].detail}</span>
              </div>
              <div className="slider-controls">
                <span>
                  0{testimonial + 1} / 0{testimonials.length}
                </span>
                <button onClick={() => moveTestimonial(-1)} aria-label="Previous testimonial">
                  ←
                </button>
                <button onClick={() => moveTestimonial(1)} aria-label="Next testimonial">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="community">
        <div className="container">
          <div>
            <span className="eyebrow">05 / YOUR CAMPUS. YOUR MARKET.</span>
            <h2>
              Students
              <br />
              help students.
            </h2>
            <p>Buy less new. Share more locally. Keep useful things in circulation.</p>
          </div>
          <div className="community-action">
            <Button onClick={() => navigate("register")}>Join IIT CatMart ↗</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHead({ eyebrow, title, subtitle, action }: any) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function ProductCard({
  listing,
  openListing,
  toggleFavorite,
  saved,
}: {
  listing: Listing;
  openListing: (id: number) => void;
  toggleFavorite: (id: number) => void;
  saved: boolean;
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={listing.image} alt={listing.title} />
        <Badge
          tone={
            listing.type === "Free / Giveaway"
              ? "green"
              : listing.type === "For Exchange"
                ? "yellow"
                : "maroon"
          }
        >
          {listing.type}
        </Badge>
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          onClick={() => toggleFavorite(listing.id)}
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          aria-pressed={saved}
        >
          {saved ? "Saved" : "Save"}
        </button>
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span>{listing.category}</span>
          <span>{listing.condition}</span>
        </div>
        <h3>{listing.title}</h3>
        <strong className="price">
          {listing.type === "For Sale"
            ? `₱${listing.price.toLocaleString()}`
            : listing.type === "Free / Giveaway"
              ? "FREE"
              : "FOR EXCHANGE"}
        </strong>
        <div className="seller-line">
          <Avatar name={listing.seller} />
          <span>
            by <b>{listing.seller}</b>
          </span>
        </div>
        <Button kind="secondary" className="full" onClick={() => openListing(listing.id)}>
          View Details
        </Button>
      </div>
    </article>
  );
}

function MarketplacePage({
  listings,
  openListing,
  favorites,
  toggleFavorite,
  initialCategory = "All categories",
  initialType = "All types",
}: any) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [type, setType] = useState(initialType);
  const [condition, setCondition] = useState("All conditions");
  const [sort, setSort] = useState("Newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = listings.filter(
      (listing: Listing) =>
        listing.status === "Active" &&
        `${listing.title} ${listing.description} ${listing.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (category !== "All categories")
      result = result.filter((listing: Listing) => listing.category === category);
    if (type !== "All types") result = result.filter((listing: Listing) => listing.type === type);
    if (condition !== "All conditions")
      result = result.filter((listing: Listing) => listing.condition === condition);
    if (sort === "Price: Low to High")
      result = [...result].sort((a: Listing, b: Listing) => a.price - b.price);
    if (sort === "Price: High to Low")
      result = [...result].sort((a: Listing, b: Listing) => b.price - a.price);
    return result;
  }, [listings, query, category, type, condition, sort]);

  const clear = () => {
    setCategory("All categories");
    setType("All types");
    setCondition("All conditions");
    setQuery("");
    setSort("Newest");
  };
  return (
    <div className="page container">
      <div className="market-heading">
        <span className="eyebrow">CAMPUS MARKETPLACE</span>
        <h1>Explore Marketplace</h1>
        <p>Find affordable items from students across MSU-IIT.</p>
      </div>
      <div className="market-toolbar">
        <label className="search">
          <span>Search</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search textbooks, calculators, supplies..."
          />
        </label>
        <button
          className="filter-toggle"
          onClick={() => setFiltersOpen(!filtersOpen)}
          aria-expanded={filtersOpen}
          aria-controls="market-filters"
        >
          Filters
        </button>
        <Field label="Sort by">
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </Field>
      </div>
      <div className="market-layout">
        <aside id="market-filters" className={`filters ${filtersOpen ? "filters-open" : ""}`}>
          <div className="filter-head">
            <h3>Filters</h3>
            <button onClick={clear}>Clear all</button>
          </div>
          <FilterGroup
            title="Category"
            value={category}
            setValue={setCategory}
            options={["All categories", ...CATEGORIES]}
          />
          <FilterGroup
            title="Listing type"
            value={type}
            setValue={setType}
            options={["All types", "For Sale", "For Exchange", "Free / Giveaway"]}
          />
          <FilterGroup
            title="Condition"
            value={condition}
            setValue={setCondition}
            options={["All conditions", "New", "Good", "Fair"]}
          />
        </aside>
        <section className="market-results">
        <div className="results-line" role="status" aria-live="polite">
          <strong>{filtered.length} {filtered.length === 1 ? "listing" : "listings"}</strong>
            <span>Available within the MSU-IIT community</span>
          </div>
          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((listing: Listing) => (
                <ProductCard
                  key={listing.id}
                  listing={listing}
                  openListing={openListing}
                  toggleFavorite={toggleFavorite}
                  saved={favorites.includes(listing.id)}
                />
              ))}
            </div>
          ) : (
            <Empty
              title="No listings match your filters"
              text="Try broadening your search or clearing the selected filters."
              action={<Button onClick={clear}>Clear filters</Button>}
            />
          )}
        </section>
      </div>
    </div>
  );
}

function FilterGroup({ title, value, setValue, options }: any) {
  return (
    <div className="filter-group" role="radiogroup" aria-label={title}>
      <h4>{title}</h4>
      {options.map((option: string) => (
        <label key={option}>
          <input
            type="radio"
            name={title.toLowerCase().replace(/\W+/g, "-")}
            checked={value === option}
            onChange={() => setValue(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

function DetailsPage({
  listing,
  listings,
  favorites,
  toggleFavorite,
  openListing,
  startConversation,
  submitRequest,
  navigate,
  setToast,
}: any) {
  const [modal, setModal] = useState<"request" | "offer" | "report" | null>(null);
  const [offer, setOffer] = useState("");
  const [report, setReport] = useState("");
  const otherListings = listings
    .filter((item: Listing) => item.sellerId === listing.sellerId && item.id !== listing.id)
    .slice(0, 3);
  const requestLabel =
    listing.type === "For Sale"
      ? "Buy / Request Item"
      : listing.type === "For Exchange"
        ? "Make Exchange Offer"
        : "Request Free Item";
  const sendRequest = () => {
    if (listing.type === "For Exchange" && !offer.trim()) return;
    submitRequest(listing, offer);
    setModal(null);
    navigate("transactions", true);
  };
  return (
    <div className="page container">
      <button className="back-link" onClick={() => navigate("marketplace")}>
        ← Back to Marketplace
      </button>
      <div className="details-grid">
        <div className="details-image">
          <img src={listing.image} alt={listing.title} />
          <span>Prototype image sourced from Unsplash</span>
        </div>
        <section className="details-info">
          <div className="detail-topline">
            <Badge
              tone={
                listing.type === "For Sale"
                  ? "maroon"
                  : listing.type === "For Exchange"
                    ? "yellow"
                    : "green"
              }
            >
              {listing.type}
            </Badge>
            <span>Posted {listing.posted}</span>
          </div>
          <h1>{listing.title}</h1>
          <strong className="details-price">
            {listing.type === "For Sale"
              ? `₱${listing.price.toLocaleString()}`
              : listing.type === "For Exchange"
                ? "Open to Exchange"
                : "FREE"}
          </strong>
          <div className="detail-facts">
            <div>
              <span>Category</span>
              <strong>{listing.category}</strong>
            </div>
            <div>
              <span>Condition</span>
              <strong>{listing.condition}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>{listing.status}</strong>
            </div>
          </div>
          <div className="description">
            <h3>About this item</h3>
            <p>{listing.description}</p>
            {listing.exchangeFor && (
              <p>
                <b>Looking for:</b> {listing.exchangeFor}
              </p>
            )}
            {listing.notes && <p className="note">{listing.notes}</p>}
          </div>
          <div className="detail-actions">
            <Button
              disabled={listing.status !== "Active"}
              onClick={() => setModal(listing.type === "For Exchange" ? "offer" : "request")}
            >
              {listing.status === "Active" ? requestLabel : `Item ${listing.status.toLowerCase()}`}
            </Button>
            <Button kind="secondary" disabled={listing.status !== "Active"} onClick={() => startConversation(listing)}>
              Message Seller
            </Button>
            <Button kind="ghost" disabled={listing.status !== "Active"} onClick={() => toggleFavorite(listing.id)}>
              {favorites.includes(listing.id) ? "Remove from Favorites" : "Add to Favorites"}
            </Button>
          </div>
          <p className="safety-note">
            No online payment is processed. Meet in a safe, public place on campus and inspect the
            item first.
          </p>
        </section>
      </div>
      <section className="seller-card">
        <Avatar name={listing.seller} large />
        <div>
          <span>SELLER</span>
          <h3>{listing.seller}</h3>
          <p>College of Engineering · 3rd Year</p>
          <div>
            <b>4.8 / 5 rating</b>
            <span>12 completed transactions</span>
          </div>
        </div>
        <Button kind="secondary" onClick={() => startConversation(listing)}>
          Contact Seller
        </Button>
      </section>
      {otherListings.length > 0 && (
        <section className="section compact">
          <SectionHead
            eyebrow="MORE FROM THIS SELLER"
            title={`${listing.seller.split(" ")[0]}'s other listings`}
          />
          <div className="product-grid small-grid">
            {otherListings.map((item: Listing) => (
              <ProductCard
                key={item.id}
                listing={item}
                openListing={openListing}
                toggleFavorite={toggleFavorite}
                saved={favorites.includes(item.id)}
              />
            ))}
          </div>
        </section>
      )}
      <button className="report-link" onClick={() => setModal("report")}>
        Report this listing
      </button>
      {(modal === "request" || modal === "offer") && (
        <Modal
          title={
            listing.type === "For Exchange" ? "Send exchange proposal" : "Confirm your request"
          }
          onClose={() => setModal(null)}
        >
          <div className="modal-content">
            <p>
              You are requesting <b>{listing.title}</b> from {listing.seller}. This is a simulated
              request; arrange the exchange directly through messages.
            </p>
            {listing.type === "For Exchange" && (
              <Field label="What would you like to offer?">
                <textarea
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                  placeholder="Describe your item, its condition, and any relevant details."
                />
              </Field>
            )}
            <div className="button-row end">
              <Button kind="ghost" onClick={() => setModal(null)}>
                Cancel
              </Button>
              <Button
                onClick={sendRequest}
                disabled={listing.type === "For Exchange" && !offer.trim()}
              >
                Submit Request
              </Button>
            </div>
          </div>
        </Modal>
      )}
      {modal === "report" && (
        <Modal title="Report listing" onClose={() => setModal(null)}>
          <div className="modal-content">
            <p>
              Tell us why this listing should be reviewed. Reports are simulated for this academic
              prototype.
            </p>
            <Field label="Reason">
              <select value={report} onChange={(e) => setReport(e.target.value)}>
                <option value="">Select a reason</option>
                <option>Misleading information</option>
                <option>Prohibited item</option>
                <option>Suspected scam</option>
                <option>Already sold</option>
              </select>
            </Field>
            <div className="button-row end">
              <Button kind="ghost" onClick={() => setModal(null)}>
                Cancel
              </Button>
              <Button
                disabled={!report}
                onClick={() => {
                  setModal(null);
                  setToast("Report submitted for review.");
                }}
              >
                Submit Report
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function ListingForm({
  owner,
  listing,
  publish,
  cancel,
}: {
  owner: User;
  listing?: Listing;
  publish: (listing: Listing) => void;
  cancel: () => void;
}) {
  const [form, setForm] = useState({
    title: listing?.title || "",
    description: listing?.description || "",
    category: listing?.category || CATEGORIES[0],
    condition: listing?.condition || "Good",
    type: listing?.type || "For Sale",
    price: listing?.price ? String(listing.price) : "",
    exchangeFor: listing?.exchangeFor || "",
    notes: listing?.notes || "",
    image: listing?.image || photos.study,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState(false);
  const [imageError, setImageError] = useState("");
  const update = (key: string, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: "" } : current));
  }
  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = "Listing title is required.";
    if (!form.description.trim()) next.description = "Please add a product description.";
    else if (form.description.trim().split(/\s+/).length > 150)
      next.description = "Description must be 150 words or fewer.";
    if (!form.category) next.category = "Choose a category.";
    if (
      form.type === "For Sale" &&
      (!form.price || !Number.isFinite(Number(form.price)) || Number(form.price) <= 0)
    )
      next.price = "Enter a valid selling price.";
    if (form.type === "For Exchange" && !form.exchangeFor.trim())
      next.exchangeFor = "Describe what you want in exchange.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    publish({
      id: listing?.id || Date.now(),
      title: form.title,
      description: form.description,
      category: form.category,
      condition: form.condition as Condition,
      type: form.type as ListingType,
      price: form.type === "For Sale" ? Number(form.price) : 0,
      exchangeFor: form.exchangeFor,
      notes: form.notes,
      image: form.image,
      seller: owner.name,
      sellerId: owner.email === DEMO_SELLER.email ? "demo-seller" : "me",
      posted: listing?.posted || "Just now",
      status: listing?.status || "Active",
      inquiries: listing?.inquiries || 0,
    });
  };
  const handleImage = (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setImageError("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 1024 * 1024) {
      setImageError("Image must be 1 MB or smaller to save in this browser.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      update("image", String(reader.result));
      setImageError("");
    };
    reader.onerror = () => setImageError("Could not read this image. Try another file.");
    reader.readAsDataURL(file);
  };
  return (
    <div className="page narrow-page">
      <div className="form-heading">
        <span className="eyebrow">{listing ? "MANAGE LISTING" : "SELL ON CAMPUS"}</span>
        <h1>{listing ? "Edit your listing" : "Create a new listing"}</h1>
        <p>Share accurate details so fellow students know exactly what you are offering.</p>
      </div>
      <form className="listing-form" onSubmit={submit} noValidate>
        <section className="form-section">
          <div className="form-section-title">
            <span>01</span>
            <div>
              <h2>Product photos</h2>
              <p>Add a clear image of the actual item.</p>
            </div>
          </div>
          <label className="upload-box">
            <img src={form.image} alt="Listing preview" />
            <div>
              <strong>Choose product image</strong>
              <span>JPG, PNG, or WebP up to 1 MB. Stored in this browser.</span>
            </div>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => handleImage(e.target.files?.[0])}
            />
          </label>
          {imageError && <small className="field-error" role="alert">{imageError}</small>}
        </section>
        <section className="form-section">
          <div className="form-section-title">
            <span>02</span>
            <div>
              <h2>Item details</h2>
              <p>Help buyers understand the item’s value and condition.</p>
            </div>
          </div>
          <div className="form-grid">
            <Field label="Listing title" error={errors.title} required>
              <input
                required
                maxLength={80}
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="e.g. Scientific Calculator Casio FX-991ES Plus"
              />
            </Field>
            <Field label="Category" error={errors.category} required>
              <select required value={form.category} onChange={(e) => update("category", e.target.value)}>
                {listing?.category && !CATEGORIES.includes(listing.category) && (
                  <option>{listing.category}</option>
                )}
                {CATEGORIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Item condition" required>
              <select required value={form.condition} onChange={(e) => update("condition", e.target.value)}>
                {listing?.condition === "Like New" && <option>Like New</option>}
                <option>New</option>
                <option>Good</option>
                <option>Fair</option>
              </select>
            </Field>
            <Field label="Description" error={errors.description} required>
              <textarea
                required
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe the item, its age, and any signs of use."
              />
            </Field>
          </div>
        </section>
        <section className="form-section">
          <div className="form-section-title">
            <span>03</span>
            <div>
              <h2>Transaction details</h2>
              <p>Choose how you want to pass this item on.</p>
            </div>
          </div>
          <div className="type-picker" role="group" aria-label="Choose listing type">
            {(["For Sale", "For Exchange", "Free / Giveaway"] as ListingType[]).map((type) => (
              <button
                type="button"
                key={type}
                className={form.type === type ? "selected" : ""}
                aria-pressed={form.type === type}
                onClick={() => update("type", type)}
              >
                <strong>{type}</strong>
                <span>
                  {type === "For Sale"
                    ? "Set a peso price"
                    : type === "For Exchange"
                      ? "Trade for another item"
                      : "Give to another student"}
                </span>
              </button>
            ))}
          </div>
          <div className="form-grid spaced">
            {form.type === "For Sale" && (
              <Field label="Price (PHP)" error={errors.price} required>
                <input
                  type="number"
                  min="1"
                  required
                  value={form.price}
                  onChange={(e) => update("price", e.target.value)}
                  placeholder="0.00"
                />
              </Field>
            )}
            {form.type === "For Exchange" && (
              <Field label="What would you accept in exchange?" error={errors.exchangeFor} required>
                <input
                  required
                  value={form.exchangeFor}
                  onChange={(e) => update("exchangeFor", e.target.value)}
                  placeholder="e.g. Watercolor set or art materials"
                />
              </Field>
            )}
            <Field label="Additional notes">
              <textarea
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                placeholder="Meetup preference, inclusions, or other helpful details."
              />
            </Field>
          </div>
        </section>
        <div className="form-actions">
          <Button kind="ghost" onClick={cancel}>
            Cancel
          </Button>
          <Button
            kind="secondary"
            onClick={() => {
              if (validate()) setPreview(true);
            }}
          >
            Preview Listing
          </Button>
          <Button type="submit">{listing ? "Save Changes" : "Publish Listing"}</Button>
        </div>
      </form>
      {preview && (
        <Modal title="Listing preview" onClose={() => setPreview(false)}>
          <div className="preview-card">
            <img src={form.image} alt="" />
            <Badge tone="maroon">{form.type}</Badge>
            <h2>{form.title}</h2>
            <strong className="details-price">
              {form.type === "For Sale"
                ? `₱${Number(form.price).toLocaleString()}`
                : form.type === "For Exchange"
                  ? "Open to Exchange"
                  : "FREE"}
            </strong>
            <p>{form.description}</p>
            <div className="button-row end">
              <Button kind="ghost" onClick={() => setPreview(false)}>
                Continue Editing
              </Button>
              <Button
                onClick={() => {
                  setPreview(false);
                  document.querySelector<HTMLFormElement>(".listing-form")?.requestSubmit();
                }}
              >
                Publish
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function MessagesPage({ conversations, setConversations, activeId, setActiveId }: any) {
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const visibleConversations = conversations.filter((conversation: Conversation) =>
    `${conversation.person} ${conversation.listing} ${conversation.messages.at(-1)?.text || ""}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const active =
    conversations.find((conversation: Conversation) => conversation.id === activeId) ||
    conversations[0];
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !active) return;
    setConversations((current: Conversation[]) =>
      current.map((conversation) =>
        conversation.id === active.id
          ? {
              ...conversation,
              updated: "Now",
              messages: [
                ...conversation.messages,
                { from: "me", text: message.trim(), time: "Now" },
              ],
            }
          : conversation,
      ),
    );
    setMessage("");
  };
  return (
    <div className="messages-page container">
      <div className="messages-heading">
        <span className="eyebrow">STUDENT MESSAGING</span>
        <h1>Messages</h1>
      </div>
      <div className="messages-layout">
        <aside className="conversation-list">
          <div className="conversation-search">
            <input
              aria-label="Search conversations"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search conversations"
            />
          </div>
          {visibleConversations.length ? (
            visibleConversations.map((conversation: Conversation) => (
              <button
                key={conversation.id}
                className={active?.id === conversation.id ? "active" : ""}
                aria-pressed={active?.id === conversation.id}
                onClick={() => setActiveId(conversation.id)}
              >
                <Avatar name={conversation.person} />
                <div>
                  <strong>{conversation.person}</strong>
                  <span>{conversation.messages.at(-1)?.text}</span>
                  <small>{conversation.listing}</small>
                </div>
                <time>{conversation.updated}</time>
              </button>
            ))
          ) : (
            <div className="conversation-empty" role="status">
              <p>No conversations match “{query}”.</p>
              <button onClick={() => setQuery("")}>Clear search</button>
            </div>
          )}
        </aside>
        {active ? (
          <section className="chat">
            <header>
              <Avatar name={active.person} />
              <div>
                <strong>{active.person}</strong>
                <span>About: {active.listing}</span>
              </div>
              <Badge tone="green">Available</Badge>
            </header>
            <div className="chat-context">
              <span>Conversation about</span>
              <strong>{active.listing}</strong>
            </div>
            <div className="message-history" aria-label="Conversation messages" aria-live="polite">
              {active.messages.map((item: any, index: number) => (
                <div key={index} className={`message-bubble ${item.from}`}>
                  <p>{item.text}</p>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
            <form onSubmit={send} className="message-input">
              <input
                aria-label="Write a message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message..."
              />
              <Button type="submit" disabled={!message.trim()}>
                Send
              </Button>
            </form>
          </section>
        ) : (
          <Empty
            title="Choose a conversation"
            text="Select a student to view your message history."
          />
        )}
      </div>
    </div>
  );
}

function MyListingsPage({
  listings,
  transactions,
  edit,
  deleteListing,
  updateStatus,
  navigate,
}: any) {
  const [pendingStatus, setPendingStatus] = useState<{ id: number; status: ListingStatus } | null>(null);
  const mine: Listing[] = listings;
  const pending = transactions.filter(
    (item: Transaction) => item.role === "Selling" && item.status === "Pending",
  ).length;
  const completed = transactions.filter(
    (item: Transaction) => item.role === "Selling" && item.status === "Completed",
  ).length;
  return (
    <div className="page container">
      <div className="dashboard-head">
        <div>
          <span className="eyebrow">SELLER DASHBOARD</span>
          <h1>My Listings</h1>
          <p>Manage everything you have posted on IIT CatMart.</p>
        </div>
        <Button onClick={() => navigate("create", true)}>Create New Listing</Button>
      </div>
      <div className="stat-grid">
        <Stat label="Total Listings" value={mine.length} />
        <Stat
          label="Active Listings"
          value={mine.filter((item: Listing) => item.status === "Active").length}
        />
        <Stat label="Pending Requests" value={pending} />
        <Stat label="Completed" value={completed} />
      </div>
      <section className="dashboard-section">
        <div className="dashboard-title">
          <h2>Your inventory</h2>
          <span>{mine.length} items</span>
        </div>
        {mine.length ? (
          <div className="listing-table">
            {mine.map((listing: Listing) => (
              <article key={listing.id}>
                <img src={listing.image} alt="" />
                <div className="table-main">
                  <Badge
                    tone={
                      listing.status === "Active"
                        ? "green"
                        : listing.status === "Sold"
                          ? "neutral"
                          : "yellow"
                    }
                  >
                    {listing.status}
                  </Badge>
                  <h3>{listing.title}</h3>
                  <p>{listing.type === "For Sale" ? `₱${listing.price}` : listing.type}</p>
                </div>
                <div className="inquiry-count">
                  <strong>{listing.inquiries}</strong>
                  <span>inquiries</span>
                </div>
                <div className="table-actions">
                  <Button kind="secondary" disabled={listing.status === "Sold" || listing.status === "Unavailable"} onClick={() => edit(listing.id)}>
                    Edit
                  </Button>
                  <select
                    value={listing.status}
                    disabled={listing.status === "Sold" || listing.status === "Unavailable"}
                    aria-label={`Status for ${listing.title}`}
                    onChange={(e) => {
                      const status = e.target.value as ListingStatus;
                      if (status === "Sold" || status === "Unavailable")
                        setPendingStatus({ id: listing.id, status });
                      else updateStatus(listing.id, status);
                    }}
                  >
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Reserved</option>
                    <option>Sold</option>
                    <option>Unavailable</option>
                  </select>
                  <Button kind="danger" onClick={() => deleteListing(listing.id)}>
                    Delete
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Empty
            title="You have no listings yet"
            text="Post your first item and reach students across campus."
            action={<Button onClick={() => navigate("create", true)}>Create Listing</Button>}
          />
        )}
      </section>
      {pendingStatus && (
        <Modal title={`Mark listing ${pendingStatus.status.toLowerCase()}?`} onClose={() => setPendingStatus(null)}>
          <div className="modal-content">
            <p>
              {pendingStatus.status === "Sold"
                ? "Confirming marks this item as sold and removes it from buyers’ favorites."
                : "Confirming marks this item unavailable and removes it from buyers’ favorites."}
            </p>
            <p><strong>This is permanent.</strong> After confirmation, the listing can’t be edited or have its status changed.</p>
            <div className="button-row end">
              <Button kind="ghost" onClick={() => setPendingStatus(null)}>Cancel</Button>
              <Button kind="danger" onClick={() => {
                updateStatus(pendingStatus.id, pendingStatus.status);
                setPendingStatus(null);
              }}>Confirm {pendingStatus.status}</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function TransactionsPage({
  transactions,
  setTransactions,
  setListings,
  setFavorites,
  listings,
  addNotification,
  setToast,
  startConversation,
}: any) {
  const [tab, setTab] = useState("All Requests");
  const [reviewing, setReviewing] = useState<Transaction | null>(null);
  const [rating, setRating] = useState("5");
  const [reviewText, setReviewText] = useState("");
  const tabs = ["All Requests", "Buying", "Selling", "Exchanges", "Giveaways", "Completed"];
  const visible = transactions.filter((item: Transaction) => {
    if (tab === "Buying") return item.role === "Buying";
    if (tab === "Selling") return item.role === "Selling";
    if (tab === "Exchanges") return item.type === "For Exchange";
    if (tab === "Giveaways") return item.type === "Free / Giveaway";
    if (tab === "Completed") return item.status === "Completed";
    return true;
  });
  const update = (id: number, status: TransactionStatus) => {
    const transaction = transactions.find((item: Transaction) => item.id === id);
    setTransactions((current: Transaction[]) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    if (status === "Completed" && transaction) {
      setListings((current: Listing[]) =>
        current.map((listing) =>
          listing.id === transaction.listingId ? { ...listing, status: "Sold" } : listing,
        ),
      );
      setFavorites((current: number[]) => current.filter((favorite) => favorite !== transaction.listingId));
    }
    addNotification(`Transaction status updated to ${status.toLowerCase()}.`);
    setToast(`Request marked as ${status.toLowerCase()}.`);
  };
  return (
    <div className="page container">
      <div className="dashboard-head">
        <div>
          <span className="eyebrow">REQUEST TRACKING</span>
          <h1>My Transactions</h1>
          <p>Track requests and coordinate directly with other students.</p>
        </div>
        <div className="prototype-label">SIMULATED TRANSACTIONS ONLY</div>
      </div>
      <div className="tabs">
        {tabs.map((item) => (
          <button
            key={item}
            className={tab === item ? "active" : ""}
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="transaction-list">
        {visible.map((item: Transaction) => {
          const listing = listings.find((candidate: Listing) => candidate.id === item.listingId);
          return (
            <article className="transaction-card" key={item.id}>
              <div className="transaction-image">
                {listing ? <img src={listing.image} alt="" /> : <span>{item.listing[0]}</span>}
              </div>
              <div className="transaction-main">
                <div>
                  <Badge tone={item.role === "Buying" ? "maroon" : "yellow"}>{item.role}</Badge>
                  <Badge
                    tone={
                      item.status === "Accepted" || item.status === "Completed"
                        ? "green"
                        : item.status === "Rejected" || item.status === "Cancelled"
                          ? "red"
                          : "yellow"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
                <h3>{item.listing}</h3>
                <p>
                  {item.role === "Buying" ? "Seller" : "Buyer"}: <b>{item.otherParty}</b> ·{" "}
                  {item.date}
                </p>
                {item.offer && <small>Offer: {item.offer}</small>}
              </div>
              <div className="transaction-actions">
                {item.role === "Selling" && item.status === "Pending" && (
                  <>
                    <Button onClick={() => update(item.id, "Accepted")}>Accept</Button>
                    <Button kind="danger" onClick={() => update(item.id, "Rejected")}>
                      Reject
                    </Button>
                  </>
                )}
                {item.status === "Accepted" && (
                  <Button onClick={() => update(item.id, "Completed")}>Mark Completed</Button>
                )}
                {item.status === "Pending" && item.role === "Buying" && (
                  <Button kind="ghost" onClick={() => update(item.id, "Cancelled")}>
                    Cancel Request
                  </Button>
                )}
                {item.status === "Completed" && (
                  <Button kind="secondary" onClick={() => setReviewing(item)}>
                    Leave Review
                  </Button>
                )}
                {listing && (
                  <Button kind="secondary" onClick={() => startConversation(listing)}>
                    Message
                  </Button>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {!visible.length && (
        <Empty title="Nothing here yet" text="Transactions matching this view will appear here." />
      )}
      {reviewing && (
        <Modal title={`Review ${reviewing.otherParty}`} onClose={() => setReviewing(null)}>
          <div className="modal-content">
            <p>
              Share a short review to help fellow students build trust in the campus marketplace.
            </p>
            <Field label="Rating">
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5">5 — Excellent</option>
                <option value="4">4 — Good</option>
                <option value="3">3 — Okay</option>
                <option value="2">2 — Poor</option>
                <option value="1">1 — Very poor</option>
              </select>
            </Field>
            <Field label="Review">
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="How was the communication and meetup?"
              />
            </Field>
            <div className="button-row end">
              <Button kind="ghost" onClick={() => setReviewing(null)}>
                Cancel
              </Button>
              <Button
                disabled={!reviewText.trim()}
                onClick={() => {
                  setReviewing(null);
                  setReviewText("");
                  setToast(`${rating}-star review submitted. Thank you.`);
                }}
              >
                Submit Review
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function ProfilePage({ user, listings, navigate, logout }: any) {
  const mine = listings.filter((listing: Listing) => listing.sellerId === "me");
  return (
    <div className="page container profile-page">
      <section className="profile-banner">
        <div className="profile-intro">
          <Avatar name={user.name} large />
          <div>
            <span className="eyebrow light">STUDENT PROFILE</span>
            <h1>{user.name}</h1>
            <p>
              {user.college} · {user.year}
            </p>
          </div>
        </div>
        <div className="button-row">
          <Button kind="yellow" onClick={() => navigate("edit-profile", true)}>
            Edit Profile
          </Button>
          <Button kind="ghost" onClick={logout}>
            Log out
          </Button>
        </div>
      </section>
      <div className="profile-layout">
        <div>
          <section className="profile-card">
            <h2>About</h2>
            <p>{user.bio}</p>
            <dl>
              <div>
                <dt>MSU-IIT email</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Member since</dt>
                <dd>{user.joined}</dd>
              </div>
            </dl>
          </section>
          <section className="profile-card">
            <div className="dashboard-title">
              <h2>Recent reviews</h2>
              <span>4.8 average</span>
            </div>
            {[
              [
                "Jamie Santos",
                "Easy to coordinate with and arrived on time. The item was exactly as described.",
                "5.0",
              ],
              ["Kris Tan", "Friendly seller and smooth campus meetup.", "4.7"],
            ].map(([name, review, rating]) => (
              <div className="review" key={name}>
                <Avatar name={name} />
                <div>
                  <strong>{name}</strong>
                  <p>{review}</p>
                </div>
                <b>{rating}</b>
              </div>
            ))}
          </section>
        </div>
        <aside>
          <div className="profile-stats">
            <Stat label="Seller Rating" value={4.8 as any} />
            <Stat label="Completed Transactions" value={8} />
            <Stat
              label="Active Listings"
              value={mine.filter((item: Listing) => item.status === "Active").length}
            />
          </div>
          <div className="profile-card">
            <h3>Quick links</h3>
            <button onClick={() => navigate("listings", true)}>
              Manage my listings <span>→</span>
            </button>
            <button onClick={() => navigate("transactions", true)}>
              View transactions <span>→</span>
            </button>
            <button onClick={() => navigate("favorites", true)}>
              Saved listings <span>→</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function EditProfilePage({ user, save, cancel }: any) {
  const [form, setForm] = useState<User>(user);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const update = (key: keyof User, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: "" } : current));
  };
  return (
    <div className="page narrow-page">
      <div className="form-heading">
        <span className="eyebrow">PROFILE SETTINGS</span>
        <h1>Edit your profile</h1>
        <p>Keep your student information current so others know who they are trading with.</p>
      </div>
      <form
        className="profile-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const next: Record<string, string> = {};
          if (!form.name.trim()) next.name = "Full name is required.";
          if (!/^[^\s@]+@g\.msuiit\.edu\.ph$/i.test(form.email.trim()))
            next.email = "Use a valid @g.msuiit.edu.ph student email.";
          setErrors(next);
          if (Object.keys(next).length) return;
          save({ ...form, name: form.name.trim(), email: form.email.trim() });
        }}
      >
        <div className="photo-editor">
          <Avatar name={form.name} large />
          <div>
            <strong>Profile picture</strong>
            <span>Photo uploads are unavailable in this prototype; your initials identify your account.</span>
          </div>
        </div>
        <div className="form-grid">
        <Field label="Full name" error={errors.name} required>
          <input value={form.name} onChange={(e) => update("name", e.target.value)} required />
        </Field>
        <Field label="MSU-IIT email" error={errors.email} required>
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
            />
          </Field>
          <Field label="College" required>
            <select required value={form.college} onChange={(e) => update("college", e.target.value)}>
              <option>College of Computer Studies</option>
              <option>College of Engineering</option>
              <option>College of Science and Mathematics</option>
              <option>College of Education</option>
              <option>College of Arts and Social Sciences</option>
            </select>
          </Field>
          <Field label="Year level" required>
            <select required value={form.year} onChange={(e) => update("year", e.target.value)}>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
              <option>5th Year</option>
            </select>
          </Field>
          <Field label="Short bio">
            <textarea value={form.bio} onChange={(e) => update("bio", e.target.value)} />
          </Field>
        </div>
        <div className="form-actions">
          <Button kind="ghost" onClick={cancel}>
            Cancel
          </Button>
          <Button type="submit">Save Profile</Button>
        </div>
      </form>
    </div>
  );
}

function FavoritesPage({ listings, openListing, favorites, toggleFavorite, navigate }: any) {
  const saved = listings.filter((listing: Listing) => favorites.includes(listing.id));
  return (
    <div className="page container">
      <div className="dashboard-head">
        <div>
          <span className="eyebrow">SAVED FOR LATER</span>
          <h1>Favorites</h1>
          <p>Keep track of items you may want to request.</p>
        </div>
        <span>{saved.length} {saved.length === 1 ? "saved item" : "saved items"}</span>
      </div>
      {saved.length ? (
        <div className="product-grid">
          {saved.map((listing: Listing) => (
            <ProductCard
              key={listing.id}
              listing={listing}
              openListing={openListing}
              toggleFavorite={toggleFavorite}
              saved={favorites.includes(listing.id)}
            />
          ))}
        </div>
      ) : (
        <Empty
          title="No favorites yet"
          text="Save listings while you browse and find them here later."
          action={<Button onClick={() => navigate("marketplace")}>Explore Marketplace</Button>}
        />
      )}
    </div>
  );
}

function LoginPage({ setLoggedIn, navigate, setToast, signInDemo }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@g\.msuiit\.edu\.ph$/i.test(email.trim())) return setError("email");
    if (!password) return setError("password");
    setLoggedIn(true);
    setToast("Welcome back to IIT CatMart.");
    navigate("marketplace");
  };
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to connect with the MSU-IIT student marketplace."
    >
      <form className="auth-form" onSubmit={submit} noValidate>
        <div className="demo-account-buttons">
          <Button type="button" kind="secondary" onClick={() => signInDemo("buyer")}>Use buyer demo</Button>
          <Button type="button" kind="secondary" onClick={() => signInDemo("seller")}>Use seller demo</Button>
        </div>
        <p className="demo-note">Demo accounts save changes in this browser. Switch between them to show a listing leaving the buyer’s favorites.</p>
        <Field
          label="MSU-IIT email address"
          error={error === "email" ? "Use a valid @g.msuiit.edu.ph student email." : undefined}
          required
        >
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="name@g.msuiit.edu.ph"
          />
        </Field>
        <Field label="Password" error={error === "password" ? "Enter your password." : undefined} required>
          <div className="password-input">
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
          </div>
        </Field>
        <div className="auth-options">
          <span>Password reset is not connected in this prototype.</span>
        </div>
        <Button type="submit" className="full">
          Log in
        </Button>
        <p className="demo-note">
          <b>Prototype sign-in.</b> Enter your @g.msuiit.edu.ph email and any password to continue.
        </p>
        <p className="auth-switch">
          New to IIT CatMart?{" "}
          <button type="button" onClick={() => navigate("register")}>
            Create an account
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}

function RegisterPage({ setUser, navigate, setToast }: any) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    college: "",
    year: "",
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const update = (key: string, value: string | boolean) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] ? { ...current, [key]: "" } : current));
  }
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!/^[^\s@]+@g\.msuiit\.edu\.ph$/i.test(form.email.trim()))
      next.email = "Use a valid @g.msuiit.edu.ph student email.";
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (form.password !== form.confirm) next.confirm = "Passwords do not match.";
    if (!form.college) next.college = "Select your college.";
    if (!form.year) next.year = "Select your year level.";
    if (!form.terms) next.terms = "You must agree before creating an account.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setUser({
      name: form.name.trim(),
      email: form.email.trim(),
      college: form.college,
      year: form.year,
      bio: "MSU-IIT student and new member of IIT CatMart.",
      joined: "May 2025",
    });
    setToast("Account created. Log in to continue.");
    navigate("login");
  };
  return (
    <AuthLayout
      title="Join IIT CatMart"
      subtitle="Create a student account to buy, sell, exchange, and give away items."
    >
      <form className="auth-form register-form" onSubmit={submit} noValidate>
        <Field label="Full name" error={errors.name} required>
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your complete name"
          />
        </Field>
        <Field label="MSU-IIT email address" error={errors.email} required>
          <input
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="name@g.msuiit.edu.ph"
          />
        </Field>
        <div className="two-cols">
          <Field label="Password" error={errors.password} required>
            <input
              type="password"
              autoComplete="new-password"
              required
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
            />
          </Field>
          <Field label="Confirm password" error={errors.confirm} required>
            <input
              type="password"
              autoComplete="new-password"
              required
              value={form.confirm}
              onChange={(e) => update("confirm", e.target.value)}
            />
          </Field>
        </div>
        <div className="two-cols">
          <Field label="College" error={errors.college} required>
            <select required value={form.college} onChange={(e) => update("college", e.target.value)}>
              <option value="">Select college</option>
              <option>College of Computer Studies</option>
              <option>College of Engineering</option>
              <option>College of Science and Mathematics</option>
              <option>College of Education</option>
              <option>College of Arts and Social Sciences</option>
            </select>
          </Field>
          <Field label="Year level" error={errors.year} required>
            <select required value={form.year} onChange={(e) => update("year", e.target.value)}>
              <option value="">Select year</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
              <option>5th Year</option>
            </select>
          </Field>
        </div>
        <div className="terms">
          <label>
            <input
              type="checkbox"
              required
              checked={form.terms}
              onChange={(e) => update("terms", e.target.checked)}
            />
            <span>
              I agree to use IIT CatMart responsibly and coordinate transactions safely on campus.
            </span>
          </label>
          {errors.terms && <small className="field-error" role="alert">{errors.terms}</small>}
        </div>
        <div className="verification-note">
          <b>Prototype notice:</b> Student registration and email verification are simulated. No
          real MSU-IIT verification service is connected.
        </div>
        <Button type="submit" className="full">
          Create Account
        </Button>
        <p className="auth-switch">
          Already registered?{" "}
          <button type="button" onClick={() => navigate("login")}>
            Log in
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}

function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="auth-page">
      <div className="auth-visual">
        <img src={photos.iliganCampus} alt="College of Arts and Social Sciences at MSU-IIT in Iligan City" />
        <div className="auth-visual-copy">
          <div className="wordmark light" aria-label="IIT CatMart">
            <span>IIT</span> CatMart
          </div>
          <blockquote>“A simpler way for students to help students.”</blockquote>
          <p>Exclusively designed for the MSU-IIT community.</p>
          <a
            className="auth-photo-credit"
            href="https://unsplash.com/photos/a-building-with-a-sign-on-the-front-9ePbMxWYQrs"
            target="_blank"
            rel="noreferrer"
          >
            Campus photo by Ezekiel Santos / Unsplash ↗
          </a>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-box">
          <span className="eyebrow">STUDENT ACCESS</span>
          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function Empty({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="empty">
      <span>CM</span>
      <h2>{title}</h2>
      <p>{text}</p>
      {action}
    </div>
  );
}

function Footer({ navigate }: { navigate: (page: Page, restricted?: boolean) => void }) {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <button className="wordmark light" onClick={() => navigate("home")}>
            <span>IIT</span> CatMart
          </button>
          <p>
            A student-to-student marketplace made for the MSU-IIT community. Prototype data only.
          </p>
        </div>
        <div>
          <strong>Marketplace</strong>
          <button onClick={() => navigate("marketplace")}>Browse listings</button>
          <button onClick={() => navigate("create", true)}>Sell an item</button>
          <button onClick={() => navigate("favorites", true)}>Favorites</button>
        </div>
        <div>
          <strong>Account</strong>
          <button onClick={() => navigate("profile", true)}>My profile</button>
          <button onClick={() => navigate("transactions", true)}>Transactions</button>
          <button onClick={() => navigate("messages", true)}>Messages</button>
        </div>
        <div>
          <strong>Safety reminder</strong>
          <p>
            Meet in a public campus location. Inspect items before exchanging money. IIT CatMart
            does not process payments.
          </p>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© 2026 IIT CatMart Academic Prototype</span>
        <span>Not an official MSU-IIT service</span>
      </div>
    </footer>
  );
}

export default App;
