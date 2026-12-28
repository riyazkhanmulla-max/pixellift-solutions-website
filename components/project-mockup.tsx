import { Check, Clock3, Info, Plus, UtensilsCrossed } from "lucide-react";
import styles from "./project-mockup.module.css";

type MockupVariant = "pos" | "hoarding" | "loan" | "hisabbook";

const menuItems = [
  { name: "Butter Chicken", price: "₹320", tag: "Popular" },
  { name: "Dal Makhani", price: "₹240" },
  { name: "Paneer Tikka", price: "₹280" },
  { name: "Veg Biryani", price: "₹260" },
  { name: "Garlic Naan", price: "₹60" },
  { name: "Masala Chai", price: "₹40" }
];

const ticketItems = [
  { qty: "2×", name: "Butter Chicken", amount: "₹640" },
  { qty: "1×", name: "Dal Makhani", amount: "₹240" },
  { qty: "3×", name: "Garlic Naan", amount: "₹180" }
];

const hoardingKpis = [
  { label: "Available sites", value: "18" },
  { label: "Booked", value: "42" },
  { label: "Renewals due", value: "6" },
  { label: "Open requests", value: "9" }
];

const weekBars = [
  { day: "Mon", height: "72%", tone: "booked" },
  { day: "Tue", height: "48%", tone: "available" },
  { day: "Wed", height: "86%", tone: "booked" },
  { day: "Thu", height: "60%", tone: "available" },
  { day: "Fri", height: "92%", tone: "renewal" },
  { day: "Sat", height: "54%", tone: "booked" },
  { day: "Sun", height: "34%", tone: "available" }
];

const inventoryRows = [
  { site: "Hoard A-104", location: "Ring Road · 20×10 ft", status: "Available", tone: "available" },
  { site: "Hoard B-212", location: "Highway Junction · 30×15 ft", status: "Booked", tone: "booked" },
  { site: "Hoard C-018", location: "Market Square · 12×8 ft", status: "Renewal due", tone: "renewal" },
  { site: "Hoard D-077", location: "Airport Road · 24×12 ft", status: "Available", tone: "available" }
];

const pipelineColumns = [
  {
    stage: "New lead",
    count: 4,
    cards: [
      { ref: "HL-2041", product: "Home loan", amount: "₹42,00,000", note: "2 days in stage" },
      { ref: "BL-1108", product: "Business loan", amount: "₹18,50,000", note: "Today" }
    ]
  },
  {
    stage: "Documents",
    count: 3,
    cards: [
      { ref: "HL-2036", product: "Home loan", amount: "₹35,00,000", note: "2 of 5 received" },
      { ref: "PL-0874", product: "Personal loan", amount: "₹6,00,000", note: "Awaiting bank statement" }
    ]
  },
  {
    stage: "At bank",
    count: 2,
    cards: [{ ref: "BL-1092", product: "Business loan", amount: "₹25,00,000", note: "Query raised · 1 day" }]
  },
  {
    stage: "Sanctioned",
    count: 1,
    cards: [{ ref: "HL-2019", product: "Home loan", amount: "₹31,00,000", note: "Disbursement scheduled" }]
  }
];

const checklist = [
  { label: "KYC and identity", done: true },
  { label: "Income proof", done: true },
  { label: "Bank statements", done: true },
  { label: "Loan application", done: false },
  { label: "Property documents", done: false }
];

const expenseCategories = [
  { label: "Rent", value: "₹9,500", width: "100%" },
  { label: "Food & dining", value: "₹6,240", width: "66%" },
  { label: "Bills & utilities", value: "₹3,420", width: "36%" },
  { label: "Transport", value: "₹2,180", width: "23%" }
];

function PosMockup() {
  return (
    <div className={styles.pos}>
      <div className={styles.posTop}>
        <span className={styles.posBrand}>
          <UtensilsCrossed size={15} strokeWidth={1.9} aria-hidden="true" />
          New order
        </span>
        <span className={styles.posMeta}>Table 12 · 2 guests</span>
      </div>

      <div className={styles.posBody}>
        <div className={styles.posMenu}>
          <div className={styles.posTabs}>
            <span className={styles.posTabActive}>Mains</span>
            <span>Starters</span>
            <span>Breads</span>
            <span>Drinks</span>
          </div>
          <div className={styles.menuGrid}>
            {menuItems.map((item) => (
              <div key={item.name} className={styles.menuItem}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.price}</span>
                </div>
                <span className={styles.menuAdd} aria-hidden="true">
                  <Plus size={13} strokeWidth={2.2} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.ticket}>
          <div className={styles.ticketHead}>
            <span>Order #1042</span>
            <span>Dine-in</span>
          </div>
          <ul className={styles.ticketList}>
            {ticketItems.map((item) => (
              <li key={item.name}>
                <span>
                  <em>{item.qty}</em> {item.name}
                </span>
                <strong>{item.amount}</strong>
              </li>
            ))}
          </ul>
          <div className={styles.ticketTotals}>
            <span>
              Subtotal <b>₹1,060</b>
            </span>
            <span>
              Tax (5%) <b>₹53</b>
            </span>
          </div>
          <div className={styles.ticketTotal}>
            <span>Total</span>
            <strong>₹1,113</strong>
          </div>
          <span className={styles.ticketButton}>Send to kitchen</span>
        </div>
      </div>
    </div>
  );
}

const inventoryStatusClass = {
  available: styles.pillAvailable,
  booked: styles.pillBooked,
  renewal: styles.pillRenewal
} as const;

function HoardingMockup() {
  return (
    <div className={styles.window}>
      <div className={styles.windowBar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.windowTitle}>Hoarding management</span>
      </div>

      <div className={styles.appShell}>
        <aside className={styles.sidebar}>
          <span className={styles.sidebarTitle}>Workspace</span>
          <ul>
            <li className={styles.sidebarActive}>Dashboard</li>
            <li>Inventory</li>
            <li>Bookings</li>
            <li>Customers</li>
            <li>Renewals</li>
          </ul>
        </aside>

        <div className={styles.appMain}>
          <div className={styles.kpis}>
            {hoardingKpis.map((kpi) => (
              <div key={kpi.label} className={styles.kpi}>
                <span>{kpi.label}</span>
                <strong>{kpi.value}</strong>
              </div>
            ))}
          </div>

          <div className={styles.appCols}>
            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <span>Availability this week</span>
                <span className={styles.panelTag}>Sample</span>
              </div>
              <div className={styles.week}>
                {weekBars.map((bar) => (
                  <div key={bar.day} className={styles.day}>
                    <span>{bar.day}</span>
                    <div className={styles.dayTrack}>
                      <i
                        className={
                          bar.tone === "booked"
                            ? styles.barBooked
                            : bar.tone === "renewal"
                              ? styles.barRenewal
                              : styles.barAvailable
                        }
                        style={{ height: bar.height }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.legend}>
                <span>
                  <i className={styles.dotBooked} /> Booked
                </span>
                <span>
                  <i className={styles.dotRenewal} /> Renewal
                </span>
                <span>
                  <i className={styles.dotAvailable} /> Available
                </span>
              </div>
            </div>

            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <span>Inventory</span>
                <span className={styles.panelTag}>4 of 60</span>
              </div>
              <ul className={styles.inventory}>
                {inventoryRows.map((row) => (
                  <li key={row.site}>
                    <div>
                      <strong>{row.site}</strong>
                      <span>{row.location}</span>
                    </div>
                    <em className={inventoryStatusClass[row.tone as keyof typeof inventoryStatusClass]}>
                      {row.status}
                    </em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoanMockup() {
  return (
    <div className={styles.window}>
      <div className={styles.windowBar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.windowTitle}>Loan facilitation workspace</span>
      </div>

      <div className={styles.loanShell}>
        <div className={styles.loanMain}>
          <div className={styles.loanHead}>
            <strong>Application pipeline</strong>
            <span className={styles.panelTag}>Sample</span>
          </div>

          <div className={styles.pipeline}>
            {pipelineColumns.map((column) => (
              <div key={column.stage} className={styles.column}>
                <div className={styles.columnHead}>
                  <span>{column.stage}</span>
                  <em>{column.count}</em>
                </div>
                {column.cards.map((card) => (
                  <div key={card.ref} className={styles.dealCard}>
                    <span className={styles.dealRef}>{card.ref}</span>
                    <strong>{card.product}</strong>
                    <span className={styles.dealAmount}>{card.amount}</span>
                    <span className={styles.dealNote}>
                      <Clock3 size={11} strokeWidth={2} aria-hidden="true" />
                      {card.note}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <aside className={styles.checklist}>
          <h4>Document checklist</h4>
          <ul>
            {checklist.map((item) => (
              <li key={item.label} className={item.done ? styles.checkDone : styles.checkPending}>
                {item.done ? (
                  <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                ) : (
                  <Clock3 size={13} strokeWidth={2} aria-hidden="true" />
                )}
                {item.label}
              </li>
            ))}
          </ul>
          <div className={styles.checklistFoot}>
            <span>3 of 5 received</span>
            <i>
              <b style={{ width: "60%" }} />
            </i>
          </div>
        </aside>
      </div>
    </div>
  );
}

function HisabBookMockup() {
  return (
    <div className={styles.phone}>
      <div className={styles.phoneScreen}>
        <div className={styles.phoneTop}>
          <span>Overview</span>
          <span className={styles.phoneAvatar} aria-hidden="true" />
        </div>

        <div className={styles.balanceCard}>
          <small>Net this month</small>
          <strong>₹48,250</strong>
          <div className={styles.balanceSplit}>
            <span>Income ₹72,000</span>
            <span>Spent ₹23,750</span>
          </div>
        </div>

        <div className={styles.expenseCard}>
          <small>Top categories</small>
          <ul>
            {expenseCategories.map((category) => (
              <li key={category.label}>
                <div>
                  <span>{category.label}</span>
                  <strong>{category.value}</strong>
                </div>
                <i>
                  <b style={{ width: category.width }} />
                </i>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.loanCard}>
          <div className={styles.loanCardHead}>
            <div>
              <small>Home loan</small>
              <strong>EMI ₹18,450</strong>
            </div>
            <em>74% paid</em>
          </div>
          <i className={styles.loanProgress}>
            <b style={{ width: "74%" }} />
          </i>
          <div className={styles.loanFoot}>
            <span>Next due 5 Jan</span>
            <span>61 of 240 EMIs</span>
          </div>
        </div>

        <div className={styles.phoneNav}>
          <span className={styles.phoneNavActive}>Home</span>
          <span>Reports</span>
          <span>Loans</span>
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
}

type ProjectMockupProps = {
  variant: MockupVariant;
  label: string;
  caption: string;
};

export default function ProjectMockup({ variant, label, caption }: ProjectMockupProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.stage} role="img" aria-label={label}>
        {variant === "pos" && <PosMockup />}
        {variant === "hoarding" && <HoardingMockup />}
        {variant === "loan" && <LoanMockup />}
        {variant === "hisabbook" && <HisabBookMockup />}
      </div>
      <figcaption className={styles.caption}>
        <Info size={15} aria-hidden="true" />
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
