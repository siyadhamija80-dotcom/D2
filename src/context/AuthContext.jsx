
import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback
} from "react";

import {
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import {
    doc,
    getDoc,
    onSnapshot
} from "firebase/firestore";

import { auth, db } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [plan, setPlan] = useState("Free");
    const [loading, setLoading] = useState(true);

    // Read the latest plan from Firestore
    const refreshPlan = useCallback(async () => {
        const currentUser = auth.currentUser;

        if (!currentUser) {
            setPlan("Free");
            return;
        }

        try {
            const userRef = doc(db, "users", currentUser.uid);
            const userSnapshot = await getDoc(userRef);

            if (userSnapshot.exists()) {
                const latestPlan = userSnapshot.data().plan || "Free";

                console.log("Latest plan:", latestPlan);
                setPlan(latestPlan);
            } else {
                setPlan("Free");
            }
        } catch (error) {
            console.error("Error refreshing plan:", error);
            throw error;
        }
    }, []);

    // Listen for login/logout changes
    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(
            auth,
            (currentUser) => {
                setUser(currentUser);

                if (!currentUser) {
                    setPlan("Free");
                    setLoading(false);
                }
            }
        );

        return () => unsubscribeAuth();
    }, []);

    // Listen for changes to the current user's Firestore document
    useEffect(() => {
        if (!user) {
            setPlan("Free");
            setLoading(false);
            return;
        }

        setLoading(true);

        const userRef = doc(db, "users", user.uid);

        const unsubscribeUser = onSnapshot(
            userRef,
            (snapshot) => {
                if (snapshot.exists()) {
                    const latestPlan = snapshot.data().plan || "Free";

                    console.log("Firestore plan updated:", latestPlan);
                    setPlan(latestPlan);
                } else {
                    setPlan("Free");
                }

                setLoading(false);
            },
            (error) => {
                console.error("Error listening to user document:", error);
                setLoading(false);
            }
        );

        return () => unsubscribeUser();
    }, [user]);

    // Logout
    const logout = async () => {
        await signOut(auth);
        setUser(null);
        setPlan("Free");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                plan,
                loading,
                logout,
                refreshPlan
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom authentication hook
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
