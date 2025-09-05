
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  company?: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('contacts');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  useEffect(() => {
    loadContacts();
    loadBlogPosts();
  }, []);

  const loadContacts = async () => {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setContacts(data || []);
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const loadBlogPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBlogPosts(data || []);
    } catch (error) {
      console.error('Error loading blog posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateContactStatus = async (contactId: number, status: string) => {
    try {
      const { error } = await supabase
        .from('contacts')
        .update({ status })
        .eq('id', contactId);

      if (error) throw error;

      setContacts(contacts.map((contact) =>
        contact.id === contactId ? { ...contact, status } : contact
      ));
    } catch (error) {
      console.error('Error updating contact status:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-YE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new':
        return 'جديد';
      case 'in_progress':
        return 'قيد المعالجة';
      case 'completed':
        return 'مكتمل';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded mb-8 w-1/3"></div>
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-[#1c4c84] mb-4">لوحة التحكم الإدارية</h1>
              <p className="text-[#8199bc] text-lg">إدارة طلبات العملاء والمحتوى</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm mb-8">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-reverse space-x-8 px-6">
                  <button
                    onClick={() => setActiveTab('contacts')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                      activeTab === 'contacts'
                        ? 'border-[#1c4c84] text-[#1c4c84]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <i className="ri-contacts-line ml-2"></i>
                    طلبات التواصل ({contacts.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('blog')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                      activeTab === 'blog'
                        ? 'border-[#1c4c84] text-[#1c4c84]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <i className="ri-article-line ml-2"></i>
                    المقالات ({blogPosts.length})
                  </button>
                </nav>
              </div>
            </div>

            {activeTab === 'contacts' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-[#1c4c84]">طلبات التواصل</h2>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            العميل
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            نوع الخدمة
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            الحالة
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            التاريخ
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            الإجراءات
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {contacts.map((contact) => (
                          <tr key={contact.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-medium text-gray-900">{contact.name}</div>
                                <div className="text-sm text-gray-500">{contact.email}</div>
                                <div className="text-sm text-gray-500">{contact.phone}</div>
                                {contact.company && (
                                  <div className="text-sm text-gray-400">{contact.company}</div>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900 max-w-xs truncate">
                                {contact.subject}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                                  contact.status
                                )}`}
                              >
                                {getStatusText(contact.status)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {formatDate(contact.created_at)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-reverse space-x-2">
                                <button
                                  onClick={() => setSelectedContact(contact)}
                                  className="text-[#1c4c84] hover:text-[#8199bc] cursor-pointer"
                                >
                                  <i className="ri-eye-line"></i>
                                </button>
                                <select
                                  value={contact.status}
                                  onChange={(e) => updateContactStatus(contact.id, e.target.value)}
                                  className="text-xs border border-gray-300 rounded px-2 py-1 pr-8"
                                >
                                  <option value="new">جديد</option>
                                  <option value="in_progress">قيد المعالجة</option>
                                  <option value="completed">مكتمل</option>
                                  <option value="cancelled">ملغي</option>
                                </select>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'blog' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-[#1c4c84]">إدارة المقالات</h2>
                    <Link
                      href="/admin/blog/create"
                      className="bg-[#1c4c84] text-white px-4 py-2 rounded-lg hover:bg-[#8199bc] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center"
                    >
                      <i className="ri-add-line ml-2"></i>
                      مقال جديد
                    </Link>
                  </div>

                  <div className="p-6">
                    {blogPosts.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogPosts.map((post) => (
                          <div key={post.id} className="border border-gray-200 rounded-lg p-4">
                            <h3 className="font-semibold text-[#1c4c84] mb-2">{post.title}</h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                            <div className="flex justify-between items-center text-xs text-gray-500">
                              <span>{formatDate(post.created_at)}</span>
                              <span
                                className={`px-2 py-1 rounded ${
                                  post.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                }`}
                              >
                                {post.status === 'published' ? 'منشور' : 'مسودة'}
                              </span>
                            </div>
                            <div className="mt-3 flex space-x-reverse space-x-2">
                              <button className="text-[#1c4c84] hover:text-[#8199bc] cursor-pointer">
                                <i className="ri-edit-line"></i>
                              </button>
                              <button className="text-red-600 hover:text-red-800 cursor-pointer">
                                <i className="ri-delete-bin-line"></i>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <i className="ri-article-line text-4xl text-gray-400 mb-4"></i>
                        <p className="text-gray-500">لم يتم إنشاء أي مقالات بعد</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {selectedContact && (
          <div className="fixed inset-0 bg-black bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-[#1c4c84]">تفاصيل الطلب</h3>
                <button
                  onClick={() => setSelectedContact(null)}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">اسم العميل</label>
                    <p className="text-gray-900">{selectedContact.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                    <p className="text-gray-900">{selectedContact.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                    <p className="text-gray-900">{selectedContact.phone}</p>
                  </div>
                  {selectedContact.company && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">الشركة</label>
                      <p className="text-gray-900">{selectedContact.company}</p>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">نوع الخدمة</label>
                    <p className="text-gray-900">{selectedContact.subject}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">تفاصيل الطلب</label>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedContact.message}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ الطلب</label>
                    <p className="text-gray-900">{formatDate(selectedContact.created_at)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
}
