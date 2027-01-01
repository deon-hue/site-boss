import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile,sendPasswordResetEmail,signOut,deleteUser,reauthenticateWithPopup,reauthenticateWithCredential,signInWithCredential,EmailAuthProvider,connectAuthEmulator} from 'firebase/auth';
import {getFirestore,doc,getDoc,setDoc,updateDoc,runTransaction,writeBatch,serverTimestamp,connectFirestoreEmulator} from 'firebase/firestore/lite';
const app=initializeApp({apiKey:'AIzaSyBNr_ZEF5NuZyQTGQh6blSlDdLwdwvnoB4',authDomain:'site-boss-be32e.firebaseapp.com',projectId:'site-boss-be32e',storageBucket:'site-boss-be32e.firebasestorage.app',messagingSenderId:'144479121873',appId:'1:144479121873:web:a1526e610f45676a6ab0f0'});
const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver}),db=getFirestore(app);
if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080)}
auth.useDeviceLanguage();
const P=u=>doc(db,'players',u),G=u=>doc(db,'saves',u),me=u=>u&&{uid:u.uid,name:(u.displayName||'').split(' ')[0].slice(0,30),email:u.email||'',how:u.providerData.some(p=>p.providerId==='google.com')?'Google':'Email'},gp=()=>{const g=new GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return g};
window.SBA={
 ready:async()=>{await auth.authStateReady();return me(auth.currentUser)},
 google:async()=>me((await signInWithPopup(auth,gp())).user),
 signup:async(n,e,p)=>{const c=await createUserWithEmailAndPassword(auth,e,p);await updateProfile(c.user,{displayName:n}).catch(()=>{});return{...me(c.user),name:n}},
 signin:async(e,p)=>me((await signInWithEmailAndPassword(auth,e,p)).user),
 reset:e=>sendPasswordResetEmail(auth,e),
 out:()=>signOut(auth),
 // the saved game: rev goes up by one each time, so a second device can't quietly write over a newer game
 pull:async u=>{const d=await getDoc(G(u));return d.exists()?d.data():null},
 push:(u,rev,save,force)=>runTransaction(db,async t=>{const d=await t.get(G(u)),r=d.exists()?d.data().rev:0;if(r!==rev&&!force){const e=Error('newer');e.code='newer';throw e}t.set(G(u),{save,rev:r+1,at:serverTimestamp()});return r+1}),
 player:async u=>{const d=await getDoc(P(u));return d.exists()?d.data():null},
 join:(u,x)=>setDoc(P(u.uid),{name:u.name||'Player',email:u.email,how:u.how,news:false,firm:'',jobs:0,day:0,...x,joined:serverTimestamp(),last:serverTimestamp()}),
 seen:(u,x)=>updateDoc(P(u),{...x,last:serverTimestamp()}),
 wipe:async pw=>{const u=auth.currentUser;if(me(u).how==='Google')await reauthenticateWithPopup(u,gp());else await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,pw));const b=writeBatch(db);b.delete(G(u.uid));b.delete(P(u.uid));await b.commit();await deleteUser(u)}
};
if(EMU){const cr=()=>GoogleAuthProvider.credential(JSON.stringify({sub:window.__gm,email:window.__gm,email_verified:true,name:'Pat Smith'}));SBA.google=async()=>{if(!window.__gm)throw{code:'auth/popup-closed-by-user'};return me((await signInWithCredential(auth,cr())).user)};const w=SBA.wipe;SBA.wipe=async p=>{const u=auth.currentUser;if(me(u).how!=='Google')return w(p);await reauthenticateWithCredential(u,cr());const b=writeBatch(db);b.delete(G(u.uid));b.delete(P(u.uid));await b.commit();await deleteUser(u)}}
