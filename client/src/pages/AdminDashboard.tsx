import { ArrowLeft, ClipboardList, Clock3, LogOut, Mail, ShieldCheck, Sparkles, Users } from "lucide-react";
import { useAuth } from "../_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

const testTypeLabels: Record<string, string> = { placement: "Genel seviye", grammar: "Dil bilgisi", vocabulary: "Kelime", reading: "Okuma", conversation: "İletişim" };

export default function AdminDashboard() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const applications = trpc.admin.applications.useQuery(undefined, { enabled: isAuthenticated, retry: false });
  const attempts = trpc.admin.testAttempts.useQuery(undefined, { enabled: isAuthenticated, retry: false });

  if (loading) return <div className="dashboard-loading">Yönetim paneli hazırlanıyor...</div>;
  if (!isAuthenticated) {
    return <div className="dashboard-loading"><ShieldCheck size={30} /><p>Yönetim paneli için yönetici hesabıyla giriş yapmalısın.</p><a className="button button-primary" href="/">Ana sayfaya dön <ArrowLeft size={16} /></a></div>;
  }
  if (applications.error?.data?.code === "FORBIDDEN" || attempts.error?.data?.code === "FORBIDDEN") {
    return <div className="dashboard-loading"><ShieldCheck size={30} /><h2>Bu alan yönetici hesabına özel.</h2><p>Hesabının rolünü kontrol edip tekrar deneyebilirsin.</p><button className="button button-dark" onClick={() => logout()}>Çıkış yap <LogOut size={16} /></button></div>;
  }

  const applicationRows = applications.data || [];
  const attemptRows = attempts.data || [];
  const dataError = applications.error || attempts.error;
  const renderApplications = () => {
    if (applications.isLoading) return <p className="empty-state">Başvurular yükleniyor...</p>;
    if (applications.error) return <p className="empty-state">Başvurular görüntülenemiyor. Lütfen kısa süre sonra tekrar dene.</p>;
    if (applicationRows.length === 0) return <p className="empty-state">Henüz başvuru yok.</p>;
    return <div className="admin-list">{applicationRows.slice(0, 8).map(application => <div className="admin-list-row" key={application.id}><div className="list-avatar">{application.name.slice(0, 1).toUpperCase()}</div><div><b>{application.name}</b><small>{application.email} · {application.level}</small></div><span>{application.goal}</span><Clock3 size={14} /></div>)}</div>;
  };
  const renderAttempts = () => {
    if (attempts.isLoading) return <p className="empty-state">Sonuçlar yükleniyor...</p>;
    if (attempts.error) return <p className="empty-state">Test sonuçları görüntülenemiyor. Lütfen kısa süre sonra tekrar dene.</p>;
    if (attemptRows.length === 0) return <p className="empty-state">Henüz test sonucu yok.</p>;
    return <div className="admin-list">{attemptRows.slice(0, 8).map(attempt => <div className="admin-list-row" key={attempt.id}><div className="level-mini">{attempt.level}</div><div><b>{attempt.email}</b><small>{attempt.score} / {attempt.totalQuestions} doğru</small></div><span>{testTypeLabels[attempt.testType] || "Test"}</span><Clock3 size={14} /></div>)}</div>;
  };

  return <div className="dashboard-shell"><header className="dashboard-header"><div className="container dashboard-nav"><a className="brand" href="/"><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></a><div className="dashboard-user"><span className="admin-pill"><ShieldCheck size={14} /> Yönetici</span><span>{user?.name || user?.email}</span><button onClick={() => logout()} aria-label="Çıkış yap"><LogOut size={16} /></button></div></div></header><main className="container admin-main"><div className="admin-title"><div><p className="eyebrow">Yönetim merkezi</p><h1>Bugün kimler<br /><em>Türkçe öğrenmek istiyor?</em></h1></div><a className="back-link" href="/"><ArrowLeft size={15} /> Siteye dön</a></div>{dataError && <div className="admin-alert" role="alert">Verilerden biri şu anda yüklenemedi. Eksik bölüm güvenli şekilde boş gösteriliyor.</div>}<section className="admin-stats"><article><Users size={19} /><strong>{applicationRows.length}</strong><span>başvuru</span></article><article><ClipboardList size={19} /><strong>{attemptRows.length}</strong><span>test sonucu</span></article><article><Sparkles size={19} /><strong>{attemptRows.length ? Math.round(attemptRows.reduce((sum, item) => sum + (item.totalQuestions ? item.score / item.totalQuestions : 0), 0) / attemptRows.length * 100) : 0}%</strong><span>ortalama başarı</span></article></section><section className="admin-columns"><article className="admin-table-card"><div className="admin-card-title"><div><p className="eyebrow">Son başvurular</p><h2>İletişime geçilecek öğrenciler</h2></div><Mail size={20} /></div>{renderApplications()}</article><article className="admin-table-card"><div className="admin-card-title"><div><p className="eyebrow">Test sonuçları</p><h2>Son seviye ön değerlendirmeleri</h2></div><ClipboardList size={20} /></div>{renderAttempts()}</article></section></main></div>;
}
