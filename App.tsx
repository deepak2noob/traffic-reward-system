import { useState, useRef } from "react";

const DELHI_STATIONS = [
  "DILSHAD GARDEN","SHAHDARA","SEELAMPUR","ROHINI WEST","RITHALA","PITAMPURA","SHASTRI NAGAR","ROHINI EAST",
  "TIS HAZARI","RAJIV CHOWK","NEW DELHI (DMRC)","KASHMERE GATE","JAHANGIR PURI","GTB NAGAR",
  "CHANDNI CHOWK","CHWARI BAZAR","PATEL CHOWK","AIIMS","GREEN PARK","HAUZ KHAS","MALVIYA NAGAR",
  "SAKET","CHATTARPUR","MG ROAD","HUDA CITY CENTER","VISHWAVIDYALAYA","IFFCO CHOWK","SIKANDERPUR",
  "AZADPUR","PRAGATI MAIDAN","INA","DWARKA MOR","NAWADA","UTTAM NAGAR WEST","UTTAM NAGAR EAST",
  "JANAKPURI WEST","JANAKPURI EAST","TILAK NAGAR","SUBHASH NAGAR","RAJOURI GARDEN","MOTI NAGAR",
  "SHADIPUR","RAJENDRA PLACE","KAROL BAGH","JHANDEWALAN","R K ASHRAM MARG","BARAKHAMBA ROAD",
  "MAYUR VIHAR PHASE 1","NOIDA SECTOR 15","NOIDA SECTOR 18","BOTANICAL GARDEN","NOIDA CITY CENTRE",
  "AKSHARDHAM","TAGORE GARDEN","NOIDA SECTOR 16","PATEL NAGAR","NEW ASHOK NAGAR","LAXMI NAGAR",
  "KAUSHAMBI","VAISHALI","NIRMAN VIHAR","PREET VIHAR","NANGLOI","GOVINDPURI","BADARPUR",
  "NEHRU PLACE","BARAKHAMBA METRO STATION","NEW DELHI AIRPORT LINE","SHIVAJI STADIUM",
  "DHAULA KUAN","DELHI AEROCITY","IGI AIRPORT","DWARKA SEC 21 AIRPORT LINE"
];

export default function App() {
  const [page, setPage] = useState("auth");
  const [authMode, setAuthMode] = useState(null);
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({ username:"", email:"", password:"", credits:0, redeem:0, upi:"" });

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [searchSrc, setSearchSrc] = useState("");
  const [searchDest, setSearchDest] = useState("");

  const [isTracking, setIsTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const watchRef = useRef(null);

  const handleRegister = () => {
    setUsers([...users, {...form, credits:0}]);
    setAuthMode("login");
  };

  const handleLogin = () => {
    const u = users.find(x=>x.username===form.username && x.password===form.password);
    if(!u) return alert("Invalid");
    setUser(u);
    setPage("dashboard");
    setAuthMode(null);
  };

  const buyTicket = () => {
    const reward = 5;
    const updated = {...user, credits:user.credits+reward};
    setUser(updated);
    setUsers(users.map(u=>u.username===user.username?updated:u));
    alert(`Earned ${reward} credits`);
    setPage("dashboard");
  };

  const startTracking = () => {
    setDistance(0);
    setIsTracking(true);
    watchRef.current = navigator.geolocation.watchPosition(()=>{
      setDistance(d=>d+0.02);
    });
  };

  const stopTracking = () => {
    if (watchRef.current != null) {
      navigator.geolocation.clearWatch(watchRef.current);
      watchRef.current = null;
    }
    setIsTracking(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4">

      {/* AUTH */}
      {page==="auth" && !authMode && (
        <div className="max-w-md mx-auto mt-20 bg-gray-900 p-8 rounded-3xl shadow-xl text-center">
          <h1 className="text-3xl font-bold mb-6">Traffic Reward System</h1>
          <button className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-xl mb-3" onClick={()=>setAuthMode("login")}>Login</button>
          <button className="w-full bg-green-500 hover:bg-green-600 p-3 rounded-xl" onClick={()=>setAuthMode("register")}>Register</button>
        </div>
      )}

      {/* LOGIN / REGISTER */}
      {authMode && (
        <div className="max-w-md mx-auto mt-16 bg-gray-900 p-6 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-center">{authMode.toUpperCase()}</h2>
          <input className="w-full p-3 mb-3 rounded-lg bg-gray-800" placeholder="Username" onChange={e=>setForm({...form, username:e.target.value})}/>
          {authMode==="register" && <input className="w-full p-3 mb-3 rounded-lg bg-gray-800" placeholder="Email" onChange={e=>setForm({...form, email:e.target.value})}/>}
          <input className="w-full p-3 mb-4 rounded-lg bg-gray-800" type="password" placeholder="Password" onChange={e=>setForm({...form, password:e.target.value})}/>
          <button className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-xl" onClick={authMode==="login"?handleLogin:handleRegister}>Submit</button>
        </div>
      )}

      {/* DASHBOARD */}
      {page==="dashboard" && user && (
        <div className="max-w-md mx-auto">
          <div className="bg-gray-900 p-5 rounded-3xl shadow-xl mb-4">
            <h2 className="text-xl">Welcome, {user.username}</h2>
            <p className="text-green-400 mt-2 text-lg">Credits: {user.credits}</p>
          </div>

          <button className="w-full bg-yellow-500 hover:bg-yellow-600 p-3 rounded-xl mb-3" onClick={()=>setPage("redeem")}>Redeem</button>
          <button className="w-full bg-green-500 hover:bg-green-600 p-3 rounded-xl mb-3" onClick={()=>setPage("metro")}>Public Transport</button>
          <button className="w-full bg-gray-700 hover:bg-gray-600 p-3 rounded-xl" onClick={()=>setPage("private")}>Private Transport</button>
        </div>
      )}

      {/* METRO */}
      {page==="metro" && (
        <div className="max-w-md mx-auto bg-gray-900 p-6 rounded-3xl shadow-xl">
          <h2 className="text-xl font-bold mb-4">Metro Ticket</h2>

          {/* SOURCE */}
          <label className="text-sm text-gray-400">Source Station</label>
          {source ? (
            <div className="flex justify-between items-center bg-gray-800 p-2 rounded mb-3">
              <span>{source}</span>
              <button className="text-red-400" onClick={()=>setSource("")}>Change</button>
            </div>
          ) : (
            <>
              <input
                className="w-full p-2 mb-2 rounded bg-gray-800"
                placeholder="Search source..."
                value={searchSrc}
                onChange={(e)=>setSearchSrc(e.target.value)}
              />

              {searchSrc && (
                <div className="max-h-40 overflow-y-auto bg-gray-800 rounded mb-3">
                  {DELHI_STATIONS
                    .filter(s=>s.toLowerCase().includes(searchSrc.toLowerCase()))
                    .map((s,i)=> (
                      <div
                        key={i}
                        className="p-2 hover:bg-gray-700 cursor-pointer"
                        onClick={()=>{
                          setSource(s);
                          setSearchSrc("");
                        }}
                      >
                        {s}
                      </div>
                    ))}
                </div>
              )}
            </>
          )}

          {/* DESTINATION */}
          <label className="text-sm text-gray-400">Destination Station</label>
          {destination ? (
            <div className="flex justify-between items-center bg-gray-800 p-2 rounded mb-3">
              <span>{destination}</span>
              <button className="text-red-400" onClick={()=>setDestination("")}>Change</button>
            </div>
          ) : (
            <>
              <input
                className="w-full p-2 mb-2 rounded bg-gray-800"
                placeholder="Search destination..."
                value={searchDest}
                onChange={(e)=>setSearchDest(e.target.value)}
              />

              {searchDest && (
                <div className="max-h-40 overflow-y-auto bg-gray-800 rounded mb-3">
                  {DELHI_STATIONS
                    .filter(s=>s.toLowerCase().includes(searchDest.toLowerCase()))
                    .map((s,i)=> (
                      <div
                        key={i}
                        className="p-2 hover:bg-gray-700 cursor-pointer"
                        onClick={()=>{
                          setDestination(s);
                          setSearchDest("");
                        }}
                      >
                        {s}
                      </div>
                    ))}
                </div>
              )}
            </>
          )}

          <button className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-xl mt-4" onClick={buyTicket}>
            Pay
          </button>

          <button className="w-full mt-3 text-gray-400" onClick={()=>setPage("dashboard")}>
            Back
          </button>
        </div>
      )}

      {/* PRIVATE */}
      {page==="private" && (
        <div className="max-w-md mx-auto bg-gray-900 p-6 rounded-3xl shadow-xl text-center">
          <h2 className="text-xl font-bold mb-4">Trip Tracker</h2>
          <p className="text-lg mb-4">{distance.toFixed(2)} km</p>

          {!isTracking ? (
            <button className="w-full bg-green-500 p-3 rounded-xl" onClick={startTracking}>Start</button>
          ) : (
            <button className="w-full bg-red-500 p-3 rounded-xl" onClick={stopTracking}>End</button>
          )}

          <button className="w-full mt-3 text-gray-400" onClick={()=>setPage("dashboard")}>Back</button>
        </div>
      )}

      {/* REDEEM */}
      {page==="redeem" && user && (
        <div className="max-w-md mx-auto bg-gray-900 p-6 rounded-3xl shadow-xl">
          <h2 className="text-xl font-bold mb-4">Redeem</h2>
          <p>Credits: {user.credits}</p>
          <p className="mb-4">Value: ₹{Math.floor(user.credits/100)}</p>

          <input className="w-full p-2 mb-3 rounded bg-gray-800" placeholder="Credits" onChange={(e)=>setForm({...form, redeem:Number(e.target.value)})}/>
          <input className="w-full p-2 mb-3 rounded bg-gray-800" placeholder="UPI ID" onChange={(e)=>setForm({...form, upi:e.target.value})}/>

          <button className="w-full bg-green-500 p-3 rounded-xl" onClick={()=>{
            const coins=form.redeem;
            if(coins<100)return alert("Min 100");
            if(coins>user.credits)return alert("Not enough");
            if(!form.upi)return alert("Enter UPI");

            const rupees=Math.floor(coins/100);
            const updated={...user, credits:user.credits-coins};
            setUser(updated);
            setUsers(users.map(u=>u.username===user.username?updated:u));

            alert(`₹${rupees} sent`);
            setPage("dashboard");
          }}>Redeem</button>

          <button className="w-full mt-3 text-gray-400" onClick={()=>setPage("dashboard")}>Back</button>
        </div>
      )}

    </div>
  );
}
