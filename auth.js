import { supabase } from './supabase-client.js';
// 1. Log in with Email & Password
export async function loginWithEmail(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
}
// 2. Sign up with Email & Password
export async function signUpWithEmail(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
        email, password, options: {
            data: { full_name: fullName, role: 'CUSTOMER' }
        }
    });
    if (error) throw error;
    return data;
}
// 3. Log in with Google OAuth
export async function loginWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: window.location.origin + '/index.html'
        }
    });
    if (error) throw error;
    return data;
}
//4. Send Mobile OTP
export async function sendPhoneOTP(phoneNumber) {
    const { data, error } = await supabase.auth.signInWithOtp({
        phone: phoneNumber
    });
    if (error) throw error;
    return data;
}
//5. Verify Mobile OTP
export async function verifyPhoneOTP(phoneNumber, token) {
    const { data, error } = await supabase.auth.verifyOtp({
        phone: phoneNumber,
        token: token,
        type: 'sms'
    });
    if (error) throw error;
    return data;
}
//6. Check Logged-in User & Profile Data
export async function getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
    return { ...user, profile };
}
//7. Log Out
export async function logout() {
    await supabase.auth.signOut();
    window.location.href = '/login.html';
}