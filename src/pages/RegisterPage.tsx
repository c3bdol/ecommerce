import { assetUrl } from '../lib/asset';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFasl } from '../context/FaslContext';
import { getT } from '../i18n/translations';

export function RegisterPage() {
  const navigate = useNavigate();
  const { registerAccount, language, showToast } = useFasl();
  const t = getT(language);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [hub, setHub] = useState('Ain Shams Campus & Abbasiya Hub');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeCovenant, setAgreeCovenant] = useState(true);
  const [allowSwaps, setAllowSwaps] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      showToast('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match');
      return;
    }
    setSubmitting(true);
    try {
      await registerAccount({ name: fullName, email, phone, password, hub });
      navigate('/');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f7f3ea] px-4 py-12">
      <div className="pointer-events-none absolute -left-24 top-10 size-96 rounded-full bg-[#bbeed5]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 size-96 rounded-full bg-[#fdbf40]/20 blur-3xl" />

      <div className="relative w-full max-w-[540px] overflow-hidden rounded-[20px] bg-white shadow-lg ring-1 ring-[#e6e2d9]">
        <div className="p-7 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <Link
              to="/"
              className="flex size-12 items-center justify-center rounded-[14px] bg-[#013626] text-2xl font-bold text-[#fdbf40] shadow-sm"
            >
              ف
            </Link>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f7f3ea] px-3 py-1 text-[12px] font-medium text-[#414944]">
              <img src={assetUrl("/assets/figma/a62c0.svg")} alt="" className="size-3.5" />
              <span>Cairo &amp; Giza Literary Exchange</span>
            </div>
            <h1 className="font-editorial mt-3 text-[28px] font-bold text-[#013626]">
              {t.registerTitle}
            </h1>
            <p className="mt-2 max-w-[410px] text-[13.5px] leading-[20px] text-[#414944]">
              {t.registerSub}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label className="text-[12.5px] font-semibold text-[#013626]">
                {t.fullNameLabel}
              </label>
              <div className="relative mt-1.5">
                <img
                  src={assetUrl("/assets/figma/12c55.svg")}
                  alt=""
                  className="pointer-events-none absolute left-3.5 top-3.5 size-4"
                />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="h-[44px] w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] pl-10 pr-3 text-[14px]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-[12.5px] font-semibold text-[#013626]">
                  {t.emailInputLabel}
                </label>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#bbeed5]/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#013626]">
                  <img src={assetUrl("/assets/figma/0cfe1.svg")} alt="" className="size-3" />
                  Student Badge Eligible
                </span>
              </div>
              <div className="relative mt-1.5">
                <img
                  src={assetUrl("/assets/figma/f8293.svg")}
                  alt=""
                  className="pointer-events-none absolute left-3.5 top-3.5 size-4"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-[44px] w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] pl-10 pr-3 text-[14px]"
                />
              </div>
              <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#717974]">
                <img src={assetUrl("/assets/figma/10565.svg")} alt="" className="size-3" />
                <span>Using an .edu.eg email waives your first 3 campus courier handoffs.</span>
              </p>
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-[#013626]">
                Egyptian Mobile Number{' '}
                <span className="font-normal text-[#717974]">(رقم الهاتف المحمول)</span>
              </label>
              <div className="mt-1.5 flex h-[44px] items-center rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] px-3">
                <span className="mr-3 border-r border-[#e6e2d9] pr-3 text-[13px] font-semibold text-[#013626]">
                  🇪🇬 +20
                </span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full bg-transparent text-[14px] focus:outline-none"
                />
              </div>
              <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#717974]">
                <img src={assetUrl("/assets/figma/854d0.svg")} alt="" className="size-3.5" />
                <span>Courier verification SMS &amp; OTP will be dispatched before doorstep inspection.</span>
              </p>
            </div>

            <div>
              <label className="text-[12.5px] font-semibold text-[#013626]">
                Primary Cairo / Giza Community Hub
              </label>
              <div className="relative mt-1.5">
                <img
                  src={assetUrl("/assets/figma/4a850.svg")}
                  alt=""
                  className="pointer-events-none absolute left-3.5 top-3.5 size-4"
                />
                <select
                  value={hub}
                  onChange={(e) => setHub(e.target.value)}
                  className="h-[44px] w-full appearance-none rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] pl-10 pr-9 text-[14px]"
                >
                  <option>Ain Shams Campus &amp; Abbasiya Hub</option>
                  <option>Cairo Univ Gate &amp; Dokki Hub</option>
                  <option>Maadi Degla Sanctuary Hub</option>
                  <option>Zamalek Cultural Café Drop-off</option>
                  <option>AUC New Cairo Locker Hub</option>
                </select>
                <img
                  src={assetUrl("/assets/figma/9dbf2.svg")}
                  alt=""
                  className="pointer-events-none absolute right-3.5 top-4 size-3"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[12.5px] font-semibold text-[#013626]">Password</label>
                <div className="relative mt-1.5">
                  <img
                    src={assetUrl("/assets/figma/e609e.svg")}
                    alt=""
                    className="pointer-events-none absolute left-3 top-3.5 size-4"
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-[44px] w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] pl-9 pr-3 text-[14px]"
                  />
                </div>
              </div>
              <div>
                <label className="text-[12.5px] font-semibold text-[#013626]">Confirm Password</label>
                <div className="relative mt-1.5">
                  <img
                    src={assetUrl("/assets/figma/d2f90.svg")}
                    alt=""
                    className="pointer-events-none absolute left-3 top-3.5 size-4"
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="h-[44px] w-full rounded-[10px] border border-[#e6e2d9] bg-[#fdf9f0] pl-9 pr-3 text-[14px]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1 text-[12.5px] text-[#414944]">
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={agreeCovenant}
                  onChange={(e) => setAgreeCovenant(e.target.checked)}
                  required
                  className="mt-0.5 size-4 accent-[#013626]"
                />
                <span>
                  I agree to the{' '}
                  <strong className="text-[#013626] underline">
                    FASL Doorstep Inspection Covenant
                  </strong>{' '}
                  &amp; Terms of Service, guaranteeing fair condition grading for all exchanged
                  volumes.
                </span>
              </label>

              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={allowSwaps}
                  onChange={(e) => setAllowSwaps(e.target.checked)}
                  className="mt-0.5 size-4 accent-[#013626]"
                />
                <span>
                  Allow 1:1 peer swap proposals on my public bookshelf{' '}
                  <span className="ml-1 inline-flex items-center gap-1 rounded bg-[#ffdea8] px-1.5 py-0.5 text-[10.5px] font-bold text-[#6f4e00]">
                    <img src={assetUrl("/assets/figma/7af54.svg")} alt="" className="size-2.5" />
                    Swaps
                  </span>
                </span>
              </label>
            </div>

            {/* Welcome Reader Bonus */}
            <div className="flex items-center justify-between rounded-[12px] bg-[#fdf4df] p-3.5 ring-1 ring-[#fdbf40]/40">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] bg-[#fdbf40]">
                  <img src={assetUrl("/assets/figma/e6a68.svg")} alt="" className="size-4" />
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#013626]">Welcome Reader Bonus</p>
                  <p className="text-[11.5px] text-[#6f4e00]">
                    Get +40 Page Credits on first registration
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#6f4e00] shadow-xs">
                +40 PTS
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 flex h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#1e4d3b] text-[15px] font-semibold text-white transition hover:bg-[#013626] disabled:opacity-60"
            >
              <span>{submitting ? t.creatingAccount : t.createAccountBtn}</span>
              <img src={assetUrl("/assets/figma/77060.svg")} alt="" className="size-3.5" />
            </button>
          </form>
        </div>

        <div className="border-t border-[#e6e2d9] bg-[#f7f3ea] px-6 py-4 text-center text-[12.5px] text-[#414944]">
          <p>
            {t.alreadyMember}{' '}
            <Link to="/login" className="font-bold text-[#013626] underline">
              {t.signInHere}
            </Link>
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-4 text-[11.5px] text-[#717974]">
            <span className="inline-flex items-center gap-1">
              <img src={assetUrl("/assets/figma/36d96.svg")} alt="" className="size-3" />
              100% Genuine Print
            </span>
            <span className="inline-flex items-center gap-1">
              <img src={assetUrl("/assets/figma/48814.svg")} alt="" className="size-3" />
              Zero-Waste Bookshelf
            </span>
            <span className="inline-flex items-center gap-1">
              <img src={assetUrl("/assets/figma/41d82.svg")} alt="" className="size-3" />
              Nile Scholars
            </span>
          </div>
        </div>
      </div>

      <p className="mt-5 max-w-[460px] text-center text-[12px] italic text-[#717974]">
        &ldquo;A used book is a conversation between the hand that held it and the eyes discovering
        it today.&rdquo; — Al-Azhar &amp; Maadi Booksellers Guild
      </p>
    </div>
  );
}
