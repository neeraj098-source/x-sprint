'use client';

import { use, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle, ArrowLeft, Award, BookOpen, Calendar, CheckCircle2, ChevronRight,
  Clock, Copy, FileCheck, Gift, Loader2, LogOut, Mail, Phone, RefreshCw,
  Shield, ShieldOff, User, UserPlus, Wallet,
} from 'lucide-react';
import {
  AdminUserDetail,
  adminManualEnroll,
  adminResetUserPassword,
  adminRevokeUserSessions,
  getAdminCourses,
  getAdminUserCertificates,
  getAdminUserDetail,
  getAdminUserEnrollments,
  getAdminUserReferrals,
  getAdminUserSubmissions,
  getAdminUserTransactions,
  updateAdminUser,
} from '@/lib/api';

const poppins: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const outfit: React.CSSProperties = { fontFamily: "'Outfit', sans-serif" };

const TABS = ['Overview', 'Enrollments', 'Submissions', 'Referrals', 'Transactions', 'Certificates', 'Sessions'] as const;
type Tab = typeof TABS[number];

type UserEditForm = {
  name: string;
  email: string;
  phone: string;
  dob: string;
  studyLevel: string;
  avatarUrl: string;
  upiId: string;
  referralCode: string;
  emailVerified: boolean;
  status: 'active' | 'suspended';
};

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    active: 'bg-green-100 text-green-700',
    suspended: 'bg-red-100 text-red-700',
    pending: 'bg-amber-100 text-amber-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
    under_review: 'bg-blue-100 text-brand-blue',
    resubmitted: 'bg-brand-blue text-brand-blue',
    valid: 'bg-green-100 text-green-700',
    revoked: 'bg-red-100 text-red-700',
    completed: 'bg-green-100 text-green-700',
    in_progress: 'bg-blue-100 text-brand-blue',
  };
  return map[status] || 'bg-white text-black';
};

const fmt = (value?: string | null) => value ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';
const fmtAmount = (value?: number) => value != null ? `Rs ${value.toFixed(2)}` : '-';

function buildFormState(user: AdminUserDetail): UserEditForm {
  return {
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    dob: user.dob ? user.dob.slice(0, 10) : '',
    studyLevel: user.studyLevel || '',
    avatarUrl: user.avatarUrl || '',
    upiId: user.upiId || '',
    referralCode: user.referralCode || '',
    emailVerified: user.emailVerified,
    status: user.status,
  };
}

export default function AdminUserDetailPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const [user, setUser] = useState<AdminUserDetail | null>(null);
  const [form, setForm] = useState<UserEditForm | null>(null);
  const [tab, setTab] = useState<Tab>('Overview');
  const [loading, setLoading] = useState(true);
  const [tabLoading, setTabLoading] = useState(false);
  const [tabData, setTabData] = useState<any[]>([]);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [courses, setCourses] = useState<{ id: string; courseName: string }[]>([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [copiedPw, setCopiedPw] = useState<string | null>(null);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    void fetchUser();
  }, [userId]);

  useEffect(() => {
    void fetchTabData(tab);
  }, [tab, userId, user]);

  async function fetchUser() {
    setLoading(true);
    const response = await getAdminUserDetail(userId);
    if (response.success && response.data) {
      setUser(response.data.user);
      setForm(buildFormState(response.data.user));
      setIsEditing(false);
    }
    setLoading(false);
  }

  async function fetchTabData(nextTab: Tab) {
    if (nextTab === 'Overview') return;
    if (nextTab === 'Sessions') {
      setTabData(Array.isArray(user?.sessions) ? user.sessions : []);
      return;
    }

    setTabLoading(true);
    try {
      if (nextTab === 'Enrollments') {
        const response = await getAdminUserEnrollments(userId);
        setTabData(response.success && response.data ? (response.data.enrollments || []) : []);
      } else if (nextTab === 'Submissions') {
        const response = await getAdminUserSubmissions(userId);
        setTabData(response.success && response.data ? (response.data.submissions || []) : []);
      } else if (nextTab === 'Referrals') {
        const response = await getAdminUserReferrals(userId);
        setTabData(response.success && response.data ? (response.data.referrals || []) : []);
      } else if (nextTab === 'Transactions') {
        const response = await getAdminUserTransactions(userId);
        setTabData(response.success && response.data ? (response.data.transactions || []) : []);
      } else if (nextTab === 'Certificates') {
        const response = await getAdminUserCertificates(userId);
        const data = response.success ? response.data : null;
        setTabData(Array.isArray(data) ? data : Array.isArray(data?.certificates) ? data.certificates : []);
      }
    } finally {
      setTabLoading(false);
    }
  }

  async function handleSave() {
    if (!form) return;
    setActionLoading('save');
    const response = await updateAdminUser(userId, {
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      dob: form.dob || null,
      studyLevel: form.studyLevel || null,
      avatarUrl: form.avatarUrl || null,
      upiId: form.upiId || null,
      referralCode: form.referralCode || null,
      emailVerified: form.emailVerified,
      status: form.status,
    });

    if (response.success) {
      showToast('User details updated');
      setIsEditing(false);
      await fetchUser();
    } else {
      showToast(response.error?.message || 'Failed to update user', false);
    }
    setActionLoading(null);
  }

  function handleStartEditing() {
    if (!user) return;
    setForm(buildFormState(user));
    setIsEditing(true);
  }

  function handleCancelEditing() {
    if (!user) return;
    setForm(buildFormState(user));
    setIsEditing(false);
  }

  async function handleResetPassword() {
    setActionLoading('pw');
    const response = await adminResetUserPassword(userId);
    if (response.success) {
      const password = response.data?.temporaryPassword;
      if (password) {
        setCopiedPw(password);
        navigator.clipboard.writeText(password).catch(() => {});
      }
      showToast('Temporary password copied');
    } else {
      showToast('Reset failed', false);
    }
    setActionLoading(null);
  }

  async function handleRevokeSessions() {
    setActionLoading('sessions');
    const response = await adminRevokeUserSessions(userId);
    if (response.success) {
      showToast('All sessions revoked');
      await fetchUser();
      if (tab === 'Sessions') {
        setTabData([]);
      }
    } else {
      showToast('Failed to revoke sessions', false);
    }
    setActionLoading(null);
  }

  async function handleManualEnroll() {
    if (!selectedCourse) return;
    setActionLoading('enroll');
    const response = await adminManualEnroll(userId, selectedCourse);
    if (response.success) {
      showToast('User enrolled successfully');
      setSelectedCourse('');
      setShowEnrollModal(false);
      if (tab === 'Enrollments') {
        await fetchTabData('Enrollments');
      }
    } else {
      showToast('Enrollment failed', false);
    }
    setActionLoading(null);
  }

  async function openEnrollModal() {
    setShowEnrollModal(true);
    const response = await getAdminCourses({ status: 'active', limit: 50 });
    if (response.success && response.data) {
      setCourses(response.data.courses.map((course) => ({ id: course.id, courseName: course.courseName })));
    }
  }

  const statsCards = useMemo(() => {
    if (!user) return [];
    return [
      { label: 'Wallet Balance', value: fmtAmount(user.walletBalance) },
      { label: 'Enrollments', value: String(user.counts.enrollments) },
      { label: 'Submissions', value: String(user.counts.submissions) },
      { label: 'Certificates', value: String(user.counts.certificates) },
      { label: 'Referral Earnings', value: fmtAmount(user.referralStats.totalEarned) },
      { label: 'Active Sessions', value: String(user.counts.sessions) },
    ];
  }, [user]);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-5 w-32 bg-white rounded mb-8" />
        <div className="bg-white rounded-2xl p-8 border border-brand-blue/20 shadow-sm mb-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-white shrink-0" />
            <div className="space-y-2">
              <div className="h-6 w-48 bg-white rounded" />
              <div className="h-4 w-64 bg-white rounded" />
              <div className="h-4 w-32 bg-white rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !form) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <AlertCircle className="w-12 h-12 text-red-400" />
        <p className="text-black" style={poppins}>User not found</p>
        <Link href="/admin/users" className="text-brand-blue hover:underline text-sm" style={poppins}>Back to Users</Link>
      </div>
    );
  }

  return (
    <div>
      {toast && (
        <div className={`fixed right-4 top-4 z-50 flex items-center gap-2 rounded-xl px-5 py-3 text-sm text-white shadow-lg ${toast.ok ? 'bg-green-600' : 'bg-red-600'}`} style={poppins}>
          {toast.ok ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          {toast.msg}
        </div>
      )}

      {showEnrollModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-black mb-4" style={{ ...outfit, fontWeight: 800 }}>Manual Enrollment</h2>
            <select
              value={selectedCourse}
              onChange={e => setSelectedCourse(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-blue/20 focus:ring-2 focus:ring-brand-blue outline-none mb-4 text-sm"
              style={poppins}
            >
              <option value="">Select a course…</option>
              {courses.map((course) => <option key={course.id} value={course.id}>{course.courseName}</option>)}
            </select>
            <div className="flex gap-3">
              <button onClick={() => setShowEnrollModal(false)} className="flex-1 py-2.5 rounded-xl border border-brand-blue/20 text-black text-sm hover:bg-white" style={poppins}>Cancel</button>
              <button
                onClick={handleManualEnroll}
                disabled={!selectedCourse || actionLoading === 'enroll'}
                className="flex-1 py-2.5 rounded-xl bg-brand-blue text-white text-sm disabled:opacity-60 flex items-center justify-center gap-2"
                style={{ ...poppins, fontWeight: 600 }}
              >
                {actionLoading === 'enroll' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Enroll
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Back */}
      <Link href="/admin/users" className="inline-flex items-center gap-2 text-black hover:text-brand-blue text-sm mb-6 transition-colors" style={poppins}>
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-brand-blue/20 shadow-sm p-6 md:p-8 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-linear-to-br bg-brand-blue flex items-center justify-center text-white text-3xl font-bold shrink-0" style={{ ...outfit, fontWeight: 800 }}>
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-black" style={{ ...outfit, fontWeight: 800 }}>{user.name}</h1>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadge(user.status)}`} style={poppins}>{user.status}</span>
              {user.emailVerified ? (
                <span className="flex items-center gap-1 text-xs text-green-600" style={poppins}><Shield className="h-3.5 w-3.5" /> Verified</span>
              ) : (
                <span className="flex items-center gap-1 text-black text-xs" style={poppins}><ShieldOff className="w-3.5 h-3.5" /> Unverified</span>
              )}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-black mb-4" style={poppins}>
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />{user.email}</span>
              {user.phone && <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{user.phone}</span>}
              {user.dob && <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{fmt(user.dob)}</span>}
              <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{user.studyLevel?.replace(/_/g, ' ') || 'No study level'}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />Joined {fmt(user.createdAt)}</span>
            </div>

            {copiedPw && (
              <div className="mb-4 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                <p className="text-sm text-amber-800" style={poppins}>Temp password: <strong className="font-mono">{copiedPw}</strong></p>
                <button onClick={() => { navigator.clipboard.writeText(copiedPw); }} className="rounded p-1 hover:bg-amber-200">
                  <Copy className="h-3.5 w-3.5 text-amber-700" />
                </button>
                <button onClick={() => setCopiedPw(null)} className="ml-auto text-xs text-amber-600 hover:text-amber-800" style={poppins}>Dismiss</button>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                onClick={isEditing ? handleSave : handleStartEditing}
                disabled={actionLoading === 'save'}
                className="rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm text-white transition-all hover:shadow-md disabled:opacity-60"
                style={{ ...poppins, fontWeight: 600 }}
              >
                {actionLoading === 'save' ? 'Saving…' : isEditing ? 'Save Changes' : 'Edit User'}
              </button>
              {isEditing && (
                <button
                  onClick={handleCancelEditing}
                  className="rounded-xl bg-white px-4 py-2 text-sm text-gray-700 ring-1 ring-gray-200 transition-all hover:bg-gray-50"
                  style={{ ...poppins, fontWeight: 600 }}
                >
                  Cancel
                </button>
              )}
              <button
                onClick={handleResetPassword}
                disabled={actionLoading === 'pw'}
                className="flex items-center gap-1.5 rounded-xl bg-amber-100 px-4 py-2 text-sm text-amber-700 transition-all hover:bg-amber-200 disabled:opacity-60"
                style={{ ...poppins, fontWeight: 600 }}
              >
                {actionLoading === 'pw' ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                Reset Password
              </button>
              <button
                onClick={handleRevokeSessions}
                disabled={actionLoading === 'sessions'}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black hover:bg-white text-sm disabled:opacity-60 transition-all"
                style={{ ...poppins, fontWeight: 600 }}
              >
                {actionLoading === 'sessions' ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
                Revoke Sessions
              </button>
              <button
                onClick={openEnrollModal}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-blue text-white hover:shadow-md text-sm transition-all"
                style={{ ...poppins, fontWeight: 600 }}
              >
                <UserPlus className="h-4 w-4" /> Manual Enroll
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-brand-blue/20 shadow-sm overflow-hidden">
        <div className="flex overflow-x-auto border-b border-brand-blue/20">
          {TABS.map(t => {
            const icons: Record<Tab, React.ElementType> = { Overview: User, Enrollments: BookOpen, Submissions: FileCheck, Referrals: Gift, Transactions: Wallet, Certificates: Award, Sessions: Clock };
            const Icon = icons[t];
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex items-center gap-2 px-5 py-4 text-sm whitespace-nowrap border-b-2 transition-all ${tab === t ? 'border-brand-blue/30 text-brand-blue bg-brand-blue/5/50' : 'border-transparent text-black hover:text-black hover:bg-white'}`}
                style={{ ...poppins, fontWeight: tab === t ? 600 : 400 }}
              >
                <Icon className="h-4 w-4" />
                {t}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {tab === 'Overview' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { icon: Mail, label: 'Email', value: user.email },
                { icon: Phone, label: 'Phone', value: user.phone || '—' },
                { icon: Calendar, label: 'Date of Birth', value: fmt(user.dob) },
                { icon: User, label: 'Study Level', value: user.studyLevel?.replace(/_/g, ' ') || '—' },
                { icon: Clock, label: 'Joined', value: fmt(user.createdAt) },
                { icon: Shield, label: 'Email Verified', value: user.emailVerified ? 'Yes' : 'No' },
              ].map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="bg-white rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-brand-blue" />
                      <p className="text-xs text-black" style={poppins}>{f.label}</p>
                    </div>
                    <p className="font-semibold text-black text-sm" style={poppins}>{f.value}</p>
                  </div>
                );
              })
              }
            </div>
          )}

          {tab !== 'Overview' && (
            tabLoading ? (
              <div className="animate-pulse space-y-3">
                {[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-white rounded-xl" />)}
              </div>
            ) : tabData.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-black" style={poppins}>No {tab.toLowerCase()} found for this user</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                {tab === 'Enrollments' && (
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-brand-blue/20">{['Course', 'Progress', 'Status', 'Enrolled'].map(h => <th key={h} className="text-left py-3 px-4 text-black font-semibold" style={poppins}>{h}</th>)}</tr></thead>
                    <tbody>
                      {tabData.map((e: any, i) => (
                        <tr key={i} className="border-b border-brand-blue/20 hover:bg-white">
                          <td className="py-3 px-4 font-semibold text-black" style={poppins}>{e.courseName}</td>
                          <td className="py-3 px-4 text-black" style={poppins}>Day {e.currentDay} / {e.totalDays || 7}</td>
                          <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusBadge(e.status)}`} style={poppins}>{e.status?.replace(/_/g, ' ')}</span></td>
                          <td className="py-3 px-4 text-black" style={poppins}>{fmt(e.enrolledAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {tab === 'Submissions' && (
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-brand-blue/20">{['Course', 'Status', 'Grade', 'Submitted', 'Action'].map(h => <th key={h} className="text-left py-3 px-4 text-black font-semibold" style={poppins}>{h}</th>)}</tr></thead>
                    <tbody>
                      {tabData.map((s: any, i) => (
                        <tr key={i} className="border-b border-brand-blue/20 hover:bg-white">
                          <td className="py-3 px-4 font-semibold text-black" style={poppins}>{s.courseName}</td>
                          <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusBadge(s.status)}`} style={poppins}>{s.status?.replace(/_/g, ' ')}</span></td>
                          <td className="py-3 px-4 text-black" style={poppins}>{s.grade || '—'}</td>
                          <td className="py-3 px-4 text-black" style={poppins}>{fmt(s.submittedAt)}</td>
                          <td className="py-3 px-4">
                            <Link href={`/admin/submissions/${s.id}`} className="flex items-center gap-1 text-brand-blue hover:underline text-xs" style={poppins}>View <ChevronRight className="w-3 h-3" /></Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {tab === 'Referrals' && (
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-brand-blue/20">{['Referred User', 'Email', 'Bonus', 'Status', 'Date'].map(h => <th key={h} className="text-left py-3 px-4 text-black font-semibold" style={poppins}>{h}</th>)}</tr></thead>
                    <tbody>
                      {tabData.map((r: any, i) => (
                        <tr key={i} className="border-b border-brand-blue/20 hover:bg-white">
                          <td className="py-3 px-4 font-semibold text-black" style={poppins}>{r.refereeName || r.name || '—'}</td>
                          <td className="py-3 px-4 text-black" style={poppins}>{r.refereeEmail || r.email || '—'}</td>
                          <td className="py-3 px-4 font-bold text-green-600" style={poppins}>{fmtAmount(r.bonusAmount)}</td>
                          <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusBadge(r.status)}`} style={poppins}>{r.status}</span></td>
                          <td className="py-3 px-4 text-black" style={poppins}>{fmt(r.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {tab === 'Transactions' && (
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-brand-blue/20">{['Type', 'Description', 'Amount', 'Status', 'Date'].map(h => <th key={h} className="text-left py-3 px-4 text-black font-semibold" style={poppins}>{h}</th>)}</tr></thead>
                    <tbody>
                      {tabData.map((t: any, i) => (
                        <tr key={i} className="border-b border-brand-blue/20 hover:bg-white">
                          <td className="py-3 px-4"><span className="capitalize text-black font-semibold" style={poppins}>{t.type?.replace(/_/g, ' ')}</span></td>
                          <td className="py-3 px-4 text-black max-w-xs truncate" style={poppins}>{t.description}</td>
                          <td className={`py-3 px-4 font-bold ${t.amount >= 0 ? 'text-green-600' : 'text-red-600'}`} style={poppins}>{fmtAmount(t.amount)}</td>
                          <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusBadge(t.status)}`} style={poppins}>{t.status}</span></td>
                          <td className="py-3 px-4 text-black" style={poppins}>{fmt(t.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-700" style={poppins}>{label}</label>
      {children}
    </div>
  );
}
