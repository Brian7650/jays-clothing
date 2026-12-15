import { initializeApp } from 'firebase/app';
// import SHOP_DATA from './shop-data';
import {
  getAuth,
  signInWithRedirect,
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  writeBatch,
  query,
  getDocs,
  arrayUnion,
  updateDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAAB4WxcU06FodUOa98C8xm_A5jvKLocUQ",
  authDomain: "jays-clothing.firebaseapp.com",
  projectId: "jays-clothing",
  storageBucket: "jays-clothing.firebasestorage.app",
  messagingSenderId: "420462479593",
  appId: "1:420462479593:web:ed6e70f417fe04f9630878",
  measurementId: "G-EF6GJFJE4V"
};

initializeApp(firebaseConfig);

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export const auth = getAuth();
export const signInWithGooglePopup = () =>
  signInWithPopup(auth, googleProvider);
export const signInWithGoogleRedirect = () =>
  signInWithRedirect(auth, googleProvider);

export const db = getFirestore();

export const addCollectionAndDocuments = async (
  collectionKey,
  objectsToAdd,
  field
) => {
  const collectionRef = collection(db, collectionKey);
  const batch = writeBatch(db);

  objectsToAdd.forEach((object) => {
    const docRef = doc(collectionRef, object.title.toLowerCase());
    batch.set(docRef, object);
  });

  await batch.commit();
  console.log('done');
};

export const addProductToCategory = async (categoryId, product) => {
  const categoryRef = doc(db, 'collections', categoryId);

  await updateDoc(categoryRef, {
    items: arrayUnion(product),
  });
};

yield call(addProductToCategory, 'hats', {
          id: 36,
          name: 'Adidas Wool Beanie',
          imageUrl: 'https://res.cloudinary.com/ddm8ggiyi/image/upload/v1750800541/Jays%20E-Commerce%20Data%20lite/Hats/wool-hat_lq3lz2.webp',
          price: 22,
        },
        {
          id: 37,
          name: 'Brown Dressing Hat ',
          imageUrl: 'https://res.cloudinary.com/ddm8ggiyi/image/upload/v1750800537/Jays%20E-Commerce%20Data%20lite/Hats/brown-hat_msprmj.webp',
          price: 24,
        },
        {
          id: 38,
          name: 'Beanies',
          imageUrl: 'https://res.cloudinary.com/ddm8ggiyi/image/upload/v1750800536/Jays%20E-Commerce%20Data%20lite/Hats/beanies_hekohd.webp',
          price: 30,
        },
        {
          id: 39,
          name: 'Champion Hat',
          imageUrl: 'https://res.cloudinary.com/ddm8ggiyi/image/upload/v1750800538/Jays%20E-Commerce%20Data%20lite/Hats/cap-hat_xrky8b.webp',
          price: 35,
      },);



export const getCategoriesAndDocuments = async () => {
  const collectionRef = collection(db, 'collections');
  const q = query(collectionRef);

  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((docSnapshot) => docSnapshot.data());
};

export const createUserDocumentFromAuth = async (
  userAuth,
  additionalInformation = {}
) => {
  if (!userAuth) return;

  const userDocRef = doc(db, 'users', userAuth.uid);

  const userSnapshot = await getDoc(userDocRef);

  if (!userSnapshot.exists()) {
    const { displayName, email } = userAuth;
    const createdAt = new Date();

    try {
      await setDoc(userDocRef, {
        displayName,
        email,
        createdAt,
        ...additionalInformation,
      });
    } catch (error) {
      console.log('error creating the user', error.message);
    }
  }

  return userSnapshot;
};

export const createAuthUserWithEmailAndPassword = async (email, password) => {
  if (!email || !password) return;

  return await createUserWithEmailAndPassword(auth, email, password);
};

export const signInAuthUserWithEmailAndPassword = async (email, password) => {
  if (!email || !password) return;

  return await signInWithEmailAndPassword(auth, email, password);
};

export const signOutUser = async () => await signOut(auth);

export const onAuthStateChangedListener = (callback) =>
  onAuthStateChanged(auth, callback);

export const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (userAuth) => {
        unsubscribe();
        resolve(userAuth);
      },
      reject
    );
  });
};
