import React, { useState } from "react";
import "../../assets/css/Loginform.css";
import { registerUser, loginUser, verifyUserCode, sendResetCode, setNewPassword } from "../../services/Users/Users";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AuthModal = ({ onClose, onLogin }) => {
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);

  // تسجيل الدخول أو إنشاء حساب
  const handleLoginOrRegister = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please enter email and password.");
      return;
    }
    if (step === "register" && password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      if (step === "register") {
        await registerUser({ email, password });
        toast.success(`Account created for ${email}! ✅ Check your email for verification code.`);
        setStep("verify");
      } else {
        const data = await loginUser(email, password);
        localStorage.setItem("token", data.token); // ✅ حفظ الـ token
        onLogin({ email, token: data.token, user: data.user || null });
        onClose();
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // التحقق من كود التفعيل بعد التسجيل
  const handleVerifyCode = async () => {
    if (!verificationCode.trim()) {
      toast.error("Please enter the verification code.");
      return;
    }
    setLoading(true);
    try {
      await verifyUserCode({ email, code: verificationCode });
      toast.success("Email verified successfully ✅ You can now login.");
      setStep("login");
      setVerificationCode("");
    } catch (err) {
      toast.error(err.message || "Invalid verification code.");
    } finally {
      setLoading(false);
    }
  };

  // طلب كود إعادة تعيين كلمة السر
  const handleResetPasswordRequest = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }
    setLoading(true);
    try {
      await sendResetCode(email);
      toast.success(`Password reset code sent to ${email}. ✅`);
      setStep("reset-verify");
    } catch (err) {
      toast.error(err.message || "Failed to send reset code.");
    } finally {
      setLoading(false);
    }
  };

  // تعيين كلمة السر الجديدة بعد التحقق من الكود
  const handleResetPasswordAfterVerify = async () => {
    if (!verificationCode.trim() || !password.trim() || !confirmPassword.trim()) {
      toast.error("Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      await setNewPassword({ email, code: verificationCode, newPassword: password });
      toast.success("Password changed successfully ✅ You can now login.");
      setStep("login");
      setPassword("");
      setConfirmPassword("");
      setVerificationCode("");
    } catch (err) {
      toast.error(err.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-login">
      {(step === "login" || step === "register") && (
        <>
          <h2>{step === "register" ? "Create Account" : "Login"}</h2>
          <p>{step === "register" ? "Fill your details to register" : "Login for faster checkout"}</p>
          <form onSubmit={handleLoginOrRegister} className="checkout-login-form">
            <div className="form-group">
              <label>EMAIL *</label>
              <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>PASSWORD *</label>
              <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            {step === "register" && (
              <div className="form-group">
                <label>CONFIRM PASSWORD *</label>
                <input type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
              </div>
            )}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Processing..." : step === "register" ? "Create Account" : "Log me in"}
            </button>

            <p className="toggle-text">
              {step === "register" ? "Already have an account?" : "Don't have an account?"}{" "}
              <span className="toggle-link" onClick={() => setStep(step === "register" ? "login" : "register")}>
                {step === "register" ? "Login" : "Register"}
              </span>
            </p>

            {step === "login" && (
              <p className="toggle-text">
                <span className="toggle-link" onClick={() => setStep("reset-request")}>Forgot Password?</span>
              </p>
            )}
          </form>
        </>
      )}

      {step === "verify" && (
        <>
          <h2>Email Verification</h2>
          <p>Enter the code sent to <b>{email}</b></p>
          <div className="form-group">
            <label>Verification Code *</label>
            <input type="text" placeholder="Enter code" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />
          </div>
          <button className="login-btn" onClick={handleVerifyCode} disabled={loading}>
            {loading ? "Verifying..." : "Verify"}
          </button>
        </>
      )}

      {step === "reset-request" && (
        <>
          <h2>Reset Password</h2>
          <p>Enter your email to receive reset code</p>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button className="login-btn" onClick={handleResetPasswordRequest} disabled={loading}>
            {loading ? "Processing..." : "Send Reset Code"}
          </button>
        </>
      )}

      {step === "reset-verify" && (
        <>
          <h2>Reset Password</h2>
          <p>Enter the verification code sent to <b>{email}</b> and choose a new password</p>
          <div className="form-group">
            <label>Verification Code *</label>
            <input type="text" placeholder="Enter code" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />
          </div>
          <div className="form-group">
            <label>New Password *</label>
            <input type="password" placeholder="Enter new password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Confirm New Password *</label>
            <input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>
          <button className="login-btn" onClick={handleResetPasswordAfterVerify} disabled={loading}>
            {loading ? "Processing..." : "Change Password"}
          </button>
        </>
      )}
    </div>
  );
};

export default AuthModal;
