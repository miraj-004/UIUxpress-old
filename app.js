"use strict";
// Shared components, themes, reports and app navigation.

// ui
const Context = React.createContext(null);
const useApp = () => useContext(Context);
function Btn({
  children,
  kind = "",
  ...props
}) {
  return jsx("button", {
    className: "btn " + kind,
    ...props,
    children: children
  });
}
function Field({
  label,
  options,
  ...props
}) {
  return jsxs("label", {
    children: [label, options ? jsx("select", {
      ...props,
      children: options.map((o, i) => jsx("option", {
        value: o.value ?? o,
        children: o.label ?? o
      }, i))
    }) : jsx("input", {
      ...props
    })]
  });
}
function Page({
  title,
  children,
  action
}) {
  let {
    go
  } = useApp();
  return jsxs("section", {
    className: "page",
    children: [jsxs("div", {
      className: "line",
      children: [jsx("h1", {
        children: title
      }), action]
    }), children]
  });
}
function Empty({
  children
}) {
  return jsxs("div", {
    className: "empty",
    children: [jsx(ShoppingBag, {}), children]
  });
}
function Photo({
  id
}) {
  return jsx("img", {
    src: pic(id),
    alt: ""
  });
}
function Sheet({
  title,
  children
}) {
  let {
    modal
  } = useApp();
  return jsx("div", {
    className: "shade",
    onMouseDown: e => {
      if (e.target === e.currentTarget) modal(null);
    },
    children: jsxs("section", {
      className: "sheet",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title,
      children: [jsxs("div", {
        className: "line",
        children: [jsx("h2", {
          children: title
        }), jsx("button", {
          "aria-label": "Close",
          onClick: () => modal(null),
          children: jsx(X, {})
        })]
      }), children]
    })
  });
}
function upload(file, save) {
  if (!file) return;
  if (file.size > 950000) return alert("Please select an image under 950 KB.");
  let r = new FileReader();
  r.onload = () => save(r.result);
  r.readAsDataURL(file);
}
function values(e) {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget));
}
const stars = [5, 4, 3, 2, 1].map(n => ({
  label: "★".repeat(n),
  value: n
}));
function Steps({
  options,
  current,
  choose
}) {
  return jsx("div", {
    className: "steps",
    children: options.map(x => jsx("button", {
      className: current === x ? "selected" : "",
      onClick: () => choose(x),
      children: x
    }, x))
  });
}
// Experience
function ThemeSwitch() {
  const [dark, toggle] = useState(() => localStorage.getItem("uiu-theme") ? localStorage.getItem("uiu-theme") === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("uiu-theme", dark ? "dark" : "light");
  }, [dark]);
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return jsx(motion.button, {
    className: "themeSwitch",
    "aria-label": label,
    title: label,
    onClick: () => toggle(!dark),
    whileTap: {
      scale: 0.89
    },
    children: jsx(motion.span, {
      initial: {
        rotate: -65,
        opacity: 0
      },
      animate: {
        rotate: 0,
        opacity: 1
      },
      children: dark ? jsx(Sun, {
        size: 19
      }) : jsx(Moon, {
        size: 19
      })
    }, label)
  });
}
const frames = [["rider", "Student courier riding past UIU at sunset"], ["kacchi", "Freshly served kacchi biryani"], ["friends", "Two UIU students sharing an order"], ["handoff", "On time at UIU · a student runner hands over the order"]];
function CampusScene() {
  const reduced = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const [visible, setVisible] = useState(true);
  const stage = React.useRef(null);
  const clip = React.useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  const playing = visible && !reduced;
  useEffect(() => {
    const video = clip.current;
    if (!video) return;
    if (!playing || frame !== 0) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().catch(() => {
      /* The underlying WebP stays visible. */
    });
    return () => video.pause();
  }, [frame, playing]);
  useEffect(() => {
    if (frame === 0 && clip.current) clip.current.currentTime = 0;
  }, [frame]);
  return jsxs(Fragment, {
    children: [jsx("div", {
      ref: stage,
      className: "film" + (playing ? "" : " held"),
      "aria-hidden": "true",
      children: frames.map(([name], i) => jsx("div", {
        className: "shot " + name + (i === frame ? " current" : ""),
        children: i === 0 && !reduced && jsx("video", {
          ref: clip,
          src: globalThis.localRide || "./ride.mp4",
          muted: true,
          playsInline: true,
          preload: "auto",
          disablePictureInPicture: true,
          onPlaying: e => e.currentTarget.classList.add("ready"),
          onError: e => e.currentTarget.classList.remove("ready")
        })
      }, name))
    }), jsx("div", {
      className: "reel" + (playing ? "" : " held"),
      role: "group",
      "aria-label": "Campus scenes",
      children: frames.map(([name, description], i) => jsx("button", {
        type: "button",
        "aria-label": description,
        "aria-pressed": frame === i,
        onClick: () => setFrame(i),
        children: jsx("span", {
          children: frame === i && jsx("i", {
            onAnimationEnd: () => setFrame((i + 1) % frames.length)
          })
        })
      }, name))
    })]
  });
}
function Community() {
  const {
    modal
  } = useApp();
  return jsxs("section", {
    className: "community",
    id: "community",
    "aria-labelledby": "community-title",
    children: [jsxs("div", {
      className: "communityInvite",
      children: [jsxs("h2", {
        id: "community-title",
        children: ["Made by students.", jsx("br", {}), jsx("em", {
          children: "Loved by campus."
        })]
      }), jsx("p", {
        children: "Sell your homemade meals or earn \u09F315 per delivery between classes."
      }), jsxs("div", {
        className: "joinButtons",
        children: [jsxs(Btn, {
          onClick: () => modal("seller"),
          children: [jsx(Store, {
            size: 18
          }), "Start selling"]
        }), jsxs(Btn, {
          kind: "secondaryJoin",
          onClick: () => modal("runner"),
          children: [jsx(Bike, {
            size: 19
          }), "Join as a runner"]
        })]
      })]
    }), jsx("div", {
      className: "classmates",
      role: "img",
      "aria-label": "Seven smiling classmates wearing orange and navy UIU student badges."
    })]
  });
}
function Reports() {
  let {
      db,
      role,
      shop
    } = useApp(),
    [start, from] = useState(day()),
    [end, to] = useState(day()),
    [type, set] = useState(role === owner ? "Daily sales" : "Overall orders");
  let list = db.orders.filter(o => (role === admin || o.shop === shop) && day(o.date) >= start && day(o.date) <= end && (!["Delivery performance", "Runner earnings"].includes(type) || !o.pickup));
  let done = list.filter(finished),
    revenue = done.reduce((a, o) => a + o.total - o.fee, 0),
    credits = done.reduce((a, o) => a + rewardFor(o), 0);
  let metrics = {
    Orders: list.length,
    Completed: done.length,
    "Sales (BDT)": revenue,
    "Delivery fees (BDT)": done.reduce((a, o) => a + o.fee, 0),
    "Runner credits": credits,
    "Items sold": done.reduce((n, o) => n + o.items.reduce((a, i) => a + i.qty, 0), 0),
    Deliveries: done.filter(o => !o.pickup).length
  };
  let head = ["Token", "Shop", "Status", "Runner", "Sales BDT", "Delivery BDT", "Credits"],
    rows = list.map(o => [o.id, db.shops[o.shop].name, o.status, o.assigned || "—", finished(o) ? o.total - o.fee : 0, finished(o) ? o.fee : 0, finished(o) ? rewardFor(o) : 0]);
  async function pdf() {
    const {
        jsPDF
      } = libraries.pdf,
      {
        autoTable
      } = libraries.tables;
    let doc = new jsPDF();
    doc.setTextColor("#bc4700");
    doc.setFontSize(18);
    doc.text("UIU Express | " + type, 14, 19);
    doc.setFontSize(10);
    doc.setTextColor("#222222");
    doc.text(start + " to " + end + "    |    Generated " + new Date().toISOString(), 14, 29);
    Object.entries(metrics).forEach(([k, v], n) => doc.text(k + ": " + v, 14 + n % 3 * 62, 38 + Math.floor(n / 3) * 7));
    autoTable(doc, {
      head: [head],
      body: rows.map(row => row.map(v => typeof v === "string" ? v.replaceAll("’", "\u0027") : v)),
      startY: 53,
      headStyles: {
        fillColor: "#bc4700"
      },
      didDrawPage: d => doc.text("Page " + d.pageNumber, 14, 288)
    });
    doc.save("UIU-" + type + ".pdf");
  }
  return jsxs(Page, {
    title: "Reports",
    action: jsx(Btn, {
      onClick: pdf,
      children: "Download PDF"
    }),
    children: [jsxs("div", {
      className: "filters",
      children: [jsx(Field, {
        label: "Report",
        options: role === owner ? ["Daily sales", "Monthly sales"] : ["Overall orders", "Daily sales", "Monthly sales", "Delivery performance", "Runner earnings"],
        value: type,
        onChange: e => {
          let t = e.target.value;
          set(t);
          from(t === "Monthly sales" ? day().slice(0, 8) + "01" : day());
          to(day());
        }
      }), jsx(Field, {
        label: "From",
        type: "date",
        max: end,
        value: start,
        onChange: e => from(e.target.value)
      }), jsx(Field, {
        label: "Through",
        type: "date",
        min: start,
        value: end,
        onChange: e => to(e.target.value)
      })]
    }), jsx("div", {
      className: "stats",
      children: Object.entries(metrics).map(([k, v]) => jsxs("article", {
        className: "panel",
        children: [k, jsx("h2", {
          children: v
        })]
      }, k))
    }), jsxs("div", {
      className: "panel",
      children: [jsx("h3", {
        children: "Orders by shop"
      }), db.shops.filter(s => list.some(o => o.shop === s.id)).map(s => jsxs("p", {
        children: [s.name, " ", jsx("progress", {
          value: list.filter(o => o.shop === s.id).length,
          max: list.length
        }), " ", list.filter(o => o.shop === s.id).length]
      }, s.id))]
    }), jsx(Analytics, {
      list: list,
      db: db
    }), jsx("div", {
      className: "panel scroll",
      children: jsxs("table", {
        children: [jsx("thead", {
          children: jsx("tr", {
            children: head.map(h => jsx("th", {
              children: h
            }, h))
          })
        }), jsx("tbody", {
          children: rows.map(row => jsx("tr", {
            children: row.map((v, i) => jsx("td", {
              children: v
            }, i))
          }, row[0]))
        })]
      })
    })]
  });
}
// main
const initial = {
  name: "Demo Student",
  sid: "0112000000"
};
const load = () => ensureNearby(JSON.parse(localStorage.getItem(key) || "null") || bootstrap(seed));
function App() {
  const [db, setDb] = useState(load),
    [role, setRole] = useState(sessionStorage.role || "Guest"),
    [shop, setShop] = useState(+sessionStorage.shop || 0),
    [page, setPage] = useState(["#track", "#track-google"].includes(window.location.hash) ? "Track" : "Home"),
    [tripId, setTripId] = useState(null),
    [mapFirst, setMapFirst] = useState(window.location.hash === "#track-google"),
    [panel, modal] = useState(null),
    [filters, setFilters] = useState({}),
    [pickup, setPickup] = useState(false),
    [location, setLocation] = useState(zones[0]),
    [profile, setProfile] = useState(initial),
    [toast, message] = useState(""),
    [show, eye] = useState(false);
  useEffect(() => {
    function syncLink() {
      if (window.location.hash === "#track-google") go("Track", null, true);else if (window.location.hash === "#track") go("Track");else if (window.location.hash === "#community") {
        modal(null);
        setPage("Home");
        requestAnimationFrame(() => document.getElementById("community")?.scrollIntoView({
          block: "start"
        }));
      } else if (!window.location.hash) go("Home");
    }
    window.addEventListener("hashchange", syncLink);
    return () => window.removeEventListener("hashchange", syncLink);
  }, []);
  useEffect(() => {
    if (window.location.hash !== "#community") return;
    let canceled = false;
    const showCommunity = () => {
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        if (!canceled) document.getElementById("community")?.scrollIntoView({
          block: "start",
          behavior: "instant"
        });
      }));
    };
    if (document.readyState === "complete") showCommunity();else window.addEventListener("load", showCommunity, {
      once: true
    });
    return () => {
      canceled = true;
      window.removeEventListener("load", showCommunity);
    };
  }, []);
  useEffect(() => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(db));
    function sync(e) {
      if (e.key === key) {
        let fresh = load();
        if (!fresh.shops[shop]) setShop(0);
        setDb(fresh);
      }
    }
    function close(e) {
      if (e.key === "Escape") modal(null);
    }
    window.addEventListener("storage", sync);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("keydown", close);
    };
  }, []);
  useEffect(() => {
    if (toast) {
      let t = setTimeout(() => message(""), 2200);
      return () => clearTimeout(t);
    }
  }, [toast]);
  function change(fn) {
    try {
      let d = load();
      fn(d);
      localStorage.setItem(key, JSON.stringify(d));
      setDb(d);
      return true;
    } catch (e) {
      message(e.message);
      return false;
    }
  }
  function go(p, id = null, google = false) {
    setMapFirst(google);
    setTripId(p === "Track" ? id : null);
    const target = p === "Track" ? google ? "#track-google" : "#track" : "";
    if (window.location.hash !== target) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + target);
      } catch {
        /* Standalone files can limit history updates. */
      }
    }
    modal(null);
    setPage(p);
    window.scrollTo(0, 0);
  }
  function browse(f) {
    setFilters(f);
    go("Menu");
  }
  function switchTo(r, s = 0) {
    sessionStorage.role = r;
    sessionStorage.shop = s;
    setRole(r);
    setShop(s);
    go(r === admin ? "Approvals" : r === owner || r.startsWith(runner) ? "Orders" : r === student && db.cart.length ? "Cart" : "Home");
  }
  function add(i, qty) {
    let replace = db.cart.length && db.items.find(x => x.id === db.cart[0].id)?.shop !== i.shop;
    if (replace && !confirm("Start a new cart for this shop?")) return;
    if (change(d => {
      if (replace) d.cart = [];
      let line = d.cart.find(x => x.id === i.id),
        item = d.items.find(x => x.id === i.id);
      if (!available(item) || qty + (line?.qty || 0) > item.stock) throw Error("Not enough portions available");
      if (line) line.qty += qty;else d.cart.push({
        id: i.id,
        qty,
        price: i.price
      });
    })) {
      modal(null);
      message("Added to cart");
    }
  }
  const guest = role === "Guest",
    publicView = guest || role === student,
    count = db.cart.reduce((a, c) => a + c.qty, 0);
  const pages = role === admin ? ["Approvals", "Manage shops", "Orders", "Tickets", "Reports"] : role === owner ? ["Orders", "Inventory", "Messages", "Reports"] : role.startsWith(runner) ? ["Orders", "Messages", "Earnings"] : ["Home", "Menu", "Shops", "Kitchens", "Saved", "Track", ...(guest ? [] : ["Orders", "Messages", "Wallet", "Tickets"])];
  let alerts = db.alerts.filter(a => a.to === role);
  let controls = {
    panel,
    db,
    role,
    shop,
    page,
    go,
    modal,
    browse,
    change,
    filters,
    setFilters,
    pickup,
    setPickup,
    location,
    setLocation,
    add,
    profile
  };
  let cart = jsxs("button", {
    className: "cart",
    "aria-label": "Cart " + count,
    onClick: () => go("Cart"),
    children: [jsx(ShoppingBag, {}), jsx("span", {
      children: "Cart"
    }), jsx(motion.b, {
      initial: {
        scale: 0.65
      },
      animate: {
        scale: 1
      },
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 13
      },
      children: count
    }, count)]
  });
  let logo = jsxs("button", {
    className: "brand",
    onClick: () => go(pages[0]),
    children: [jsxs("svg", {
      width: "43",
      height: "39",
      viewBox: "0 0 48 42",
      children: [jsx("path", {
        d: "M13 10h32l-5 26q-.5 4-5 4H11q-5 0-4-5l1-6h12l1-3H4l1-4h13l1-3H1l1-4h10z",
        fill: "currentColor"
      }), jsx("path", {
        d: "M22 12C23 0 38 0 37 12",
        stroke: "currentColor",
        strokeWidth: "3.5",
        fill: "none"
      }), jsx("path", {
        d: "M24 21q3 10 12 0",
        stroke: "white",
        strokeWidth: "3",
        strokeLinecap: "round",
        fill: "none"
      })]
    }), jsxs("span", {
      children: ["UIU ", jsx("i", {
        children: "Express"
      })]
    })]
  });
  return jsxs(Context.Provider, {
    value: controls,
    children: [jsx("header", {
      children: jsxs("nav", {
        children: [logo, publicView && jsxs("button", {
          className: "location",
          onClick: () => modal("location"),
          children: [jsx(MapPin, {}), jsxs("span", {
            children: [location, " ", jsx("small", {
              children: "\xB7 UIU Campus"
            })]
          }), jsx(ChevronDown, {
            size: 16
          })]
        }), jsx("div", {
          className: "grow"
        }), jsxs("button", {
          className: "trackerNav",
          "aria-label": "Delivery tracker",
          onClick: () => go("Track"),
          "aria-current": page === "Track" ? "page" : undefined,
          children: [jsx(Route, {
            size: 18
          }), jsx("span", {
            children: "Track"
          })]
        }), jsxs("button", {
          "aria-label": "Campus map",
          className: "mapBtn",
          onClick: () => modal("map"),
          children: [jsx(MapPinned, {
            size: 19
          }), jsx("span", {
            children: "Campus map"
          })]
        }), jsxs("button", {
          className: "roles",
          onClick: () => modal("roles"),
          children: [jsx(Users, {
            size: 17
          }), guest ? "Demo roles" : role, jsx(ChevronDown, {
            size: 15
          })]
        }), guest ? jsxs("button", {
          className: "login",
          onClick: () => modal("login"),
          children: [jsx(UserRound, {
            size: 19
          }), "Log in"]
        }) : jsxs("button", {
          className: "relative",
          "aria-label": "Notifications",
          onClick: () => modal("alerts"),
          children: [jsx(Bell, {}), alerts.some(a => !a.read) && jsx("i", {
            className: "dot"
          })]
        }), jsx(ThemeSwitch, {}), publicView && cart, jsx("button", {
          "aria-label": "Navigation",
          onClick: () => modal("nav"),
          children: jsx(Menu, {})
        })]
      })
    }), jsxs("main", {
      children: [jsxs(motion.div, {
        initial: page === "Home" ? false : {
          opacity: 0.45,
          y: 6
        },
        animate: {
          opacity: 1,
          y: 0
        },
        transition: {
          duration: 0.22
        },
        children: [page !== "Track" && (!publicView || page !== "Home") && jsxs(Fragment, {
          children: [jsx(Steps, {
            options: pages,
            current: page,
            choose: go
          }), role === owner && jsx(Field, {
            label: "Managing",
            options: db.shops.map(s => ({
              value: s.id,
              label: s.name
            })),
            value: shop,
            onChange: e => {
              setShop(+e.target.value);
              sessionStorage.shop = e.target.value;
            }
          })]
        }), page === "Track" ? jsx(DeliveryTracker, {
          requested: tripId,
          mapFirst: mapFirst
        }, (tripId || "main") + mapFirst) : page === "Home" ? jsx(Home, {}) : page === "Menu" ? jsx(Market, {}) : ["Shops", "Saved", "Kitchens", "Near UIU"].includes(page) ? jsx(Shops, {
          page: page
        }) : page === "Cart" ? jsx(Checkout, {}) : page === "Orders" ? jsx(Orders, {}) : page === "Tickets" ? jsx(Tickets, {}) : page === "Reports" ? jsx(Reports, {}) : page === "Messages" ? jsxs(Page, {
          title: "Messages",
          children: [jsx("p", {
            children: "Open an order to chat with its participants."
          }), visible(db, role, shop).filter(o => !o.sample && (!role.startsWith(runner) || o.assigned === role)).map(o => jsxs("button", {
            className: "panel full",
            onClick: () => modal({
              chat: o.id
            }),
            children: [o.id, " \xB7 ", db.shops[o.shop].name, " \xB7", " ", db.messages.filter(m => m.id === o.id && (m.from === role || m.to === role)).length, " ", "messages"]
          }, o.id))]
        }) : ["Wallet", "Earnings"].includes(page) ? jsx(Wallet, {}) : jsx(Management, {
          page: page
        })]
      }, page), jsxs("footer", {
        children: [logo, jsxs("div", {
          className: "actions",
          children: [pages.map(x => jsx("button", {
            onClick: () => go(x),
            children: x
          }, x)), jsx("button", {
            onClick: () => modal("help"),
            children: "Help & sources"
          }), jsx("button", {
            onClick: () => modal("roles"),
            children: "Demo roles"
          })]
        }), jsx("small", {
          children: "UIU Express \xB7 Classroom prototype \xB7 Illustrative menus, prices, ratings and photos"
        })]
      })]
    }), publicView && jsx("div", {
      className: "mobile",
      children: [["Home", House], ["Menu", Utensils], ["Track", Route], [guest ? "Cart" : "Orders", guest ? ShoppingBag : ClipboardList], ["Profile", UserRound]].map(([x, Icon]) => jsxs("button", {
        className: page === x ? "active" : "",
        onClick: () => x === "Profile" ? modal("nav") : x === "Orders" && guest ? modal("login") : go(x),
        children: [jsx(Icon, {}), x]
      }, x))
    }), panel === "fees" && jsx(Sheet, {
      title: "Delivery fees",
      children: jsx(FeeGuide, {})
    }), panel === "map" && jsx(CampusPlanner, {}), panel === "location" && jsxs(Sheet, {
      title: "Campus destination",
      children: [jsx(Btn, {
        onClick: () => modal("map"),
        children: "Choose on campus map"
      }), zones.map(z => jsx("button", {
        className: "row full",
        onClick: () => {
          setLocation(z);
          modal(null);
        },
        children: z
      }, z))]
    }), panel === "nav" && jsxs(Sheet, {
      title: role === student ? profile.name : role,
      children: [pages.map(p => jsxs("button", {
        className: "line row full",
        onClick: () => go(p),
        children: [p, jsx(ArrowRight, {})]
      }, p)), !publicView && jsx(Btn, {
        kind: "soft",
        onClick: () => go("Track"),
        children: "Delivery tracker"
      }), jsx(Btn, {
        kind: "soft",
        onClick: () => modal("map"),
        children: "Campus map"
      }), jsx(Btn, {
        onClick: () => modal("roles"),
        children: "Switch demo role"
      }), jsx(Btn, {
        kind: "soft",
        onClick: () => guest ? modal("login") : switchTo("Guest"),
        children: guest ? "Log in" : "Sign out"
      })]
    }), panel === "roles" && jsxs(Sheet, {
      title: "Demo roles",
      children: [jsx("small", {
        children: "Switch views on this device. Orders stay connected."
      }), ["Guest", student, owner, runner, "Runner 2", admin, ...db.applications.filter(a => a.status === "Approved" && a.role === runner).map(a => "Runner · " + a.name)].map(r => jsxs("button", {
        className: "line full row",
        onClick: () => switchTo(r),
        children: [r, jsx(ArrowRight, {})]
      }, r)), db.applications.filter(a => a.status === "Approved" && a.role === owner).map(a => jsx(Btn, {
        onClick: () => switchTo(owner, a.shopId),
        children: a.shop
      }, a.id)), jsx(Btn, {
        kind: "soft",
        onClick: () => modal("outlet"),
        children: "Apply as shop owner"
      }), jsx("button", {
        onClick: () => modal("pending"),
        children: "Application status"
      }), jsx("button", {
        className: "link",
        onClick: () => {
          if (confirm("Reset all local demo records?")) {
            localStorage.setItem(key, JSON.stringify(bootstrap(seed)));
            sessionStorage.removeItem("role");
            sessionStorage.removeItem("shop");
            window.location.reload();
          }
        },
        children: "Reset demo data"
      })]
    }), ["login", "register", "forgot"].includes(panel) && jsxs(Sheet, {
      title: panel === "login" ? "Student login" : panel === "register" ? "Create demo profile" : "Reset demo access",
      children: [jsxs("form", {
        onSubmit: e => {
          let v = values(e);
          if (panel === "forgot") {
            modal("login");
            message("Demo access restored. Use any demo password.");
            return;
          }
          let p = db.profiles.find(x => x.email === v.email) || initial;
          if (panel === "register") {
            delete v.password;
            change(d => d.profiles.unshift(v));
            p = v;
          }
          setProfile(p);
          switchTo(student);
        },
        children: [panel === "register" && jsxs(Fragment, {
          children: [jsx(Field, {
            name: "name",
            label: "Name",
            required: true
          }), jsx(Field, {
            name: "sid",
            label: "Student ID",
            required: true
          })]
        }), jsx(Field, {
          name: "email",
          type: "email",
          required: true,
          label: "University email",
          placeholder: "student@cse.uiu.ac.bd"
        }), panel !== "forgot" && jsxs(Fragment, {
          children: [jsx(Field, {
            name: "password",
            type: show ? "text" : "password",
            label: "Demo password",
            required: true,
            minLength: "6"
          }), jsxs("label", {
            children: [jsx("input", {
              type: "checkbox",
              checked: show,
              onChange: () => eye(!show)
            }), " ", "Show password"]
          })]
        }), jsx(Btn, {
          children: "Continue"
        })]
      }), jsx("small", {
        children: "Simulated login only. Use a fictional email and any six-character demo password."
      }), jsx(Btn, {
        kind: "soft",
        onClick: () => switchTo(student),
        children: "Continue as demo student"
      }), jsx("button", {
        onClick: () => modal(panel === "login" ? "register" : "login"),
        children: panel === "login" ? "Register" : "Log in"
      }), jsx("button", {
        onClick: () => modal("forgot"),
        children: "Forgot password?"
      })]
    }), panel === "pending" && jsxs(Sheet, {
      title: "Application status",
      children: [db.applications.map(a => jsxs("p", {
        children: [a.name, " \xB7 ", a.role, " \xB7 ", a.status, " ", a.reason]
      }, a.id)), jsx(Btn, {
        onClick: () => modal("roles"),
        children: "Demo roles"
      })]
    }), panel === "alerts" && jsxs(Sheet, {
      title: "Notifications",
      children: [alerts.map((a, i) => jsxs("button", {
        className: "row full",
        onClick: () => {
          change(d => d.alerts.filter(x => x.to === role)[i].read = true);
          if (a.body.startsWith("T-")) go("Tickets");else modal({
            order: a.id
          });
        },
        children: [a.read ? "" : "● ", a.id, " \xB7 ", a.body, " \xB7 ", clock(a.date)]
      }, i)), !alerts.length && "You’re all caught up."]
    }), panel === "help" && jsxs(Sheet, {
      title: "About UIU Express",
      children: [jsx("p", {
        children: "Student-built campus marketplace concept. Orders, messages, payments and tickets stay in this browser. Use fictional details. Reset your records through Demo roles."
      }), jsx("p", {
        children: "To report an issue, open a completed order and select Report issue."
      }), jsx("a", {
        href: "https://ciac.uiu.ac.bd/study-at-uiu/campus",
        children: "UIU campus directory"
      }), jsx("a", {
        href: "https://www.touaskitchen.com/branches",
        children: "Toua\u2019s branch directory"
      }), jsx("p", {
        children: "Menu prices and photos are examples. No live campus price feed is connected."
      })]
    }), panel?.item != null && jsx(Detail, {
      id: panel.item
    }), panel?.order && jsx(Ticket, {
      id: panel.order
    }), panel?.chat && jsx(Chat, {
      id: panel.chat,
      recipient: panel.recipient
    }), (panel?.rate || panel?.report) && jsx(Feedback, {
      id: panel.rate || panel.report,
      rate: !!panel.rate
    }), (panel?.mode || ["seller", "runner", "outlet"].includes(panel)) && jsx(BusinessForm, {
      mode: panel.mode || panel,
      id: panel.id
    }), toast && jsxs("div", {
      role: "status",
      className: "toast",
      children: [toast, toast === "Added to cart" && jsx("button", {
        onClick: () => {
          go("Cart");
          message("");
        },
        children: "View cart \u2192"
      })]
    })]
  });
}
createRoot(document.getElementById("root")).render(jsx(MotionConfig, {
  reducedMotion: "user",
  children: jsx(App, {})
}));
