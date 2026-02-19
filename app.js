// Minimal client-side auth using localStorage and SHA-256 password hashing
async function hashPassword(password){
  const enc = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

function getUsers(){
  try{return JSON.parse(localStorage.getItem('mf_users')||'[]')}catch(e){return[]}
}
function saveUsers(users){localStorage.setItem('mf_users',JSON.stringify(users))}

function getSession(){return JSON.parse(localStorage.getItem('mf_session')||'null')}
function saveSession(session){localStorage.setItem('mf_session',JSON.stringify(session))}
function clearSession(){localStorage.removeItem('mf_session')}

async function registerUser({name,email,password}){
  const users=getUsers();
  if(users.find(u=>u.email.toLowerCase()===email.toLowerCase()))throw new Error('Email already registered');
  const passHash=await hashPassword(password);
  users.push({name, email, passHash, createdAt:Date.now()});
  saveUsers(users);
  return true;
}

async function loginUser({email,password}){
  const users=getUsers();
  const user = users.find(u=>u.email.toLowerCase()===email.toLowerCase());
  if(!user)throw new Error('No account found for that email');
  const passHash=await hashPassword(password);
  if(passHash!==user.passHash)throw new Error('Invalid password');
  saveSession({email:user.email,name:user.name,loginAt:Date.now()});
  return user;
}

function requireAuth(redirectIfMissing=true){
  const s=getSession();
  if(!s){ if(redirectIfMissing) location.href='login.html'; return null }
  return s;
}

function logout(){clearSession();location.href='index.html'}

// Expose to window for form pages
window.AuthApp = {registerUser,loginUser,requireAuth,logout,getUsers,getSession}
