import { assetUrl } from '../lib/asset';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';
import { firebaseResetPassword } from '../lib/firebase';

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn, signInWithGoogle, firebaseEnabled, language, toggleLanguage, showToast } =
    useFasl();
  const t = getT(language);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await signIn(email, password);
      navigate('/');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f3ea] px-4 py-10">
      {/* Top Bar */}
      <div className="mb-4 flex w-full max-w-[490px] items-center justify-between text-[12.5px]">
        <Link to="/" className="flex items-center gap-2 font-bold text-[#013626]">
          <span className="size-2.5 rounded-full bg-[#fdbf40]" />
          <span>فَصْل FASL MARKETPLACE ·</span>
        </Link>
        <div className="flex items-center gap-3 text-[#717974]">
          <span>Cairo · Est. 2024</span>
          <button
            type="button"
            onClick={toggleLanguage}
            className="font-semibold text-[#013626] hover:underline"
          >
            {language === 'en' ? 'العربية' : 'EN'}
          </button>
        </div>
      </div>

      {/* Main Auth Card */}
      <div className="w-full max-w-[490px] overflow-hidden rounded-[20px] bg-white shadow-lg ring-1 ring-[#e6e2d9]">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#013626] via-[#fdbf40] to-[#1e4d3b]" />

        <div className="p-7 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-[12px] bg-[#013626] text-xl font-bold text-[#fdbf40]">
                ف
              </div>
              <div className="text-left">
                <p className="text-[18px] font-bold text-[#013626]">فَصْل FASL</p>
                <p className="text-[11.5px] text-[#717974]">Read it. Pass it on.</p>
              </div>
            </div>

            <h1 className="font-editorial mt-5 text-[28px] font-bold text-[#013626]">
              {t.loginTitle}
            </h1>
            <p className="mt-2 max-w-[360px] text-[13px] leading-[20px] text-[#414944]">
              {t.loginSub}
            </p>
          </div>

          {/* Egyptian University Info Callout */}
          <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-[#eefaf3] p-3.5 text-[12.5px] text-[#013626]">
            <img src={assetUrl("/assets/figma/4a6b1.svg")} alt="" className="mt-0.5 size-4 shrink-0" />
            <p>
              <strong>Egyptian University (.edu.eg) Email?</strong> Log in with your institutional
              address to instantly verify your student badge and waive swap fees.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between text-[11.5px] font-bold uppercase tracking-[0.5px] text-[#414944]">
                <label>{t.emailLabel}</label>
              </div>
              <div className="relative mt-1.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-[44px] w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] px-3.5 pr-10 text-[14px] text-[#1c1c16] focus:outline-none focus:ring-2 focus:ring-[#1e4d3b]/30"
                />
                <img
                  src={assetUrl("/assets/figma/2fd7d.svg")}
                  alt=""
                  className="absolute right-3.5 top-3.5 h-3 w-4"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11.5px] font-bold uppercase tracking-[0.5px] text-[#414944]">
                <label>{t.passwordLabel}</label>
              </div>
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-[44px] w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] px-3.5 pr-10 text-[14px] text-[#1c1c16] focus:outline-none focus:ring-2 focus:ring-[#1e4d3b]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-2.5"
                  aria-label="Toggle password"
                >
                  <img src={assetUrl("/assets/figma/ddfa5.svg")} alt="" className="size-6" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[13px]">
              <label className="flex items-center gap-2 text-[#1c1c16]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="size-4 accent-[#013626]"
                />
                <span>{t.keepSignedIn}</span>
              </label>
              <button
                type="button"
                onClick={async () => {
                  if (!email.trim()) {
                    showToast('Enter your email address first to reset your password.');
                    return;
                  }
                  if (firebaseEnabled) {
                    try {
                      await firebaseResetPassword(email.trim());
                      showToast(`Password reset email sent to ${email.trim()}`);
                    } catch (err) {
                      showToast(err instanceof Error ? err.message : 'Could not send reset email');
                    }
                  } else {
                    showToast(`Password reset link sent to ${email.trim()}`);
                  }
                }}
                className="font-semibold text-[#1e4d3b] underline"
              >
                {t.forgotPassword}
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 flex h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#1e4d3b] text-[15px] font-semibold text-white transition hover:bg-[#013626] disabled:opacity-60"
            >
              <span>{submitting ? t.signingIn : t.signInBtn}</span>
              <img src={assetUrl("/assets/figma/77060.svg")} alt="" className="size-3.5" />
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.8px] text-[#717974]">
            <span className="h-px flex-1 bg-[#e6e2d9]" />
            <span>{t.orContinueWith}</span>
            <span className="h-px flex-1 bg-[#e6e2d9]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={async () => {
                await signIn('m.ibrahim@eng.asu.edu.eg');
                navigate('/');
              }}
              className="flex h-[42px] items-center justify-center gap-2 rounded-[10px] bg-[#f7f3ea] text-[13px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9] hover:bg-[#ece8df]"
            >
              <img src={assetUrl("/assets/figma/aeadc.svg")} alt="" className="size-4" />
              <span>Egyptian Uni SSO</span>
            </button>
            <button
              type="button"
                  onClick={async () => {
                try {
                  if (firebaseEnabled) {
                    await signInWithGoogle();
                  } else {
                    await signIn('mariam.hassan@example.com');
                  }
                  navigate('/');
                } catch (err) {
                  showToast(err instanceof Error ? err.message : 'Google Sign-In failed');
                }
              }}
              className="flex h-[42px] items-center justify-center gap-2 rounded-[10px] bg-[#f7f3ea] text-[13px] font-semibold text-[#013626] ring-1 ring-[#e6e2d9] hover:bg-[#ece8df]"
            >
              <img src={assetUrl("/assets/figma/b5051.svg")} alt="" className="size-4" />
              <span>Google Account</span>
            </button>
          </div>
        </div>

        <div className="border-t border-[#e6e2d9] bg-[#f7f3ea] px-6 py-4 text-center text-[13px] text-[#414944]">
          {t.newToFasl}{' '}
          <Link to="/register" className="font-bold text-[#013626] underline">
            {t.createProfileLink}
          </Link>
        </div>
      </div>

      {/* Trust Footer Badges */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-[12px] text-[#414944]">
        <span className="inline-flex items-center gap-1.5">
          <img src={assetUrl("/assets/figma/42bbb.svg")} alt="" className="size-3.5" />
          256-bit encrypted authentication
        </span>
        <span className="inline-flex items-center gap-1.5">
          <img src={assetUrl("/assets/figma/daaca.svg")} alt="" className="size-3.5" />
          Community peer verified
        </span>
        <span className="inline-flex items-center gap-1.5">
          <img src={assetUrl("/assets/figma/9ed76.svg")} alt="" className="size-3.5" />
          Door-to-door book courier
        </span>
      </div>
    </div>
  );
}
