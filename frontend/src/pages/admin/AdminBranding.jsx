import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { getImageUrl } from '../../utils/imageUrl';

const Swal = window.Swal;

export default function AdminBranding() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingSlots, setSavingSlots] = useState({});

  // Form parameters
  const [formData, setFormData] = useState({
    admin_theme: 'theme_1',
    marquee_alert_1: '', marquee_alert_2: '', marquee_alert_3: '',
    marquee_alert_4: '', marquee_alert_5: '', marquee_alert_6: '',
  });

  // Uploaded files
  const [images, setImages] = useState({
    store_logo: null,
    store_favicon: null,
    slider_image_1: null,
    slider_image_2: null,
    slider_image_3: null,
    quick_order_banner_1: null,
    quick_order_banner_2: null,
    quick_order_banner_3: null,
    page_header_banner: null,
    about_banner: null,
    about_banner_1: null,
    about_banner_2: null,
    about_banner_3: null,
    contact_banner: null,
    contact_banner_1: null,
    contact_banner_2: null,
    contact_banner_3: null,
  });

  // Paths returned by API
  const [imagePaths, setImagePaths] = useState({});

  const fetchBranding = () => {
    setLoading(true);
    fetch('/api/admin/branding')
      .then((res) => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then((data) => {
        if (data.settings) {
          setFormData((prev) => ({
            ...prev,
            ...data.settings,
          }));
          const paths = {
            store_logo: data.settings.store_logo,
            store_favicon: data.settings.store_favicon,
            slider_image_1: data.settings.slider_image_1,
            slider_image_2: data.settings.slider_image_2,
            slider_image_3: data.settings.slider_image_3,
            quick_order_banner_1: data.settings.quick_order_banner_1,
            quick_order_banner_2: data.settings.quick_order_banner_2,
            quick_order_banner_3: data.settings.quick_order_banner_3,
            page_header_banner: data.settings.page_header_banner,
            about_banner: data.settings.about_banner || data.settings.about_banner_1,
            about_banner_1: data.settings.about_banner_1 || data.settings.about_banner,
            about_banner_2: data.settings.about_banner_2,
            about_banner_3: data.settings.about_banner_3,
            contact_banner: data.settings.contact_banner || data.settings.contact_banner_1,
            contact_banner_1: data.settings.contact_banner_1 || data.settings.contact_banner,
            contact_banner_2: data.settings.contact_banner_2,
            contact_banner_3: data.settings.contact_banner_3,
          };
          setImagePaths(paths);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load branding settings:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBranding();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setImages((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const saveImageSlot = async (key) => {
    if (!images[key]) {
      Swal.fire({
        icon: 'warning',
        title: 'No file selected',
        text: 'Please select an image file first before saving.',
      });
      return;
    }

    setSavingSlots((prev) => ({ ...prev, [key]: true }));

    const postData = new FormData();
    postData.append(key, images[key]);

    try {
      const res = await fetch('/api/admin/branding/update', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: postData,
      });

      let data = {};
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(text || `Server returned status ${res.status}`);
      }

      if (res.ok && data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Slot Saved!',
          text: 'Image has been uploaded successfully.',
          showConfirmButton: false,
          timer: 1500,
        });
        setImages((prev) => ({ ...prev, [key]: null }));
        fetchBranding();
      } else {
        const errorMsg = data.message || (data.errors ? Object.values(data.errors).flat().join(' ') : null) || data.error || 'Failed to upload image.';
        Swal.fire({
          icon: 'error',
          title: 'Upload Failed',
          text: errorMsg,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.message || 'An error occurred during upload.',
      });
    } finally {
      setSavingSlots((prev) => ({ ...prev, [key]: false }));
    }
  };

  const removeImageSlot = async (key) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the image in this slot.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, remove it!',
    });

    if (!result.isConfirmed) return;

    setSavingSlots((prev) => ({ ...prev, [key]: true }));

    const postData = new FormData();
    postData.append('remove_image_key', key);

    try {
      const res = await fetch('/api/admin/branding/update', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: postData,
      });

      let data = {};
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      }

      if (res.ok && data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Removed!',
          text: 'Image slot has been cleared.',
          showConfirmButton: false,
          timer: 1500,
        });
        fetchBranding();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: data.error || 'Failed to remove image.',
        });
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred while removing.',
      });
    } finally {
      setSavingSlots((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const postData = new FormData();
    Object.keys(formData).forEach((key) => {
      postData.append(key, formData[key] || '');
    });

    Object.keys(images).forEach((key) => {
      if (images[key]) {
        postData.append(key, images[key]);
      }
    });

    try {
      const res = await fetch('/api/admin/branding/update', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: postData,
      });

      let data = {};
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(text || `Server returned status ${res.status}`);
      }

      if (res.ok && (data.success || data.status === 'success' || !data.error)) {
        Swal.fire({
          icon: 'success',
          title: 'Branding Saved!',
          text: 'Branding customizations have been updated.',
          showConfirmButton: false,
          timer: 1500,
        });
        fetchBranding();
      } else {
        const errorMsg = data.message || (data.errors ? Object.values(data.errors).flat().join(' ') : null) || data.error || 'Failed to update branding options.';
        Swal.fire({
          icon: 'error',
          title: 'Save Failed',
          text: errorMsg,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.message || 'Failed to update branding config.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
          <i className="fa-solid fa-spinner animate-spin text-3xl text-crimson-600"></i>
          <p className="text-sm font-semibold text-slate-500">Loading custom themes & brandings...</p>
        </div>
      </AdminLayout>
    );
  }

  const themes = [
    { value: 'theme_1', label: 'Theme 1: Royal Crimson & Gold (Classic Festive)' },
    { value: 'theme_2', label: 'Theme 2: Royal Indigo & Amber (Modern Sapphire)' },
    { value: 'theme_3', label: 'Theme 3: Festive Emerald & Sunset Orange (Eco Green)' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8 select-none text-slate-800 animate-fade-in">
        {/* Header */}
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Storefront Branding & Themes</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-none font-semibold">
            Customize theme palette, logos, slider banners, and marquee header alerts
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 text-xs font-semibold">
          
          {/* Active theme color selection */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Store Active Theme
            </h3>
            <div className="max-w-xs space-y-1.5">
              <label className="text-[9px] font-black text-slate-450 uppercase tracking-widest block">
                Visual Styling Palette
              </label>
              <select
                name="admin_theme"
                value={formData.admin_theme}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-4 py-2.5 text-xs font-bold outline-none transition-all"
              >
                {themes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Logo & Favicon Customization */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Store logo & favicon
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Store Logo */}
              <div className="space-y-3">
                <label className="text-[9px] font-black text-slate-450 uppercase tracking-widest block">
                  Store Logo Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  name="store_logo"
                  onChange={handleFileChange}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none transition-all"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => saveImageSlot('store_logo')}
                    disabled={savingSlots.store_logo}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                  >
                    {savingSlots.store_logo ? 'Saving...' : 'Save Logo'}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImageSlot('store_logo')}
                    disabled={!imagePaths.store_logo || savingSlots.store_logo}
                    className="flex-1 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                  >
                    Remove
                  </button>
                </div>
                {imagePaths.store_logo && (
                  <div className="w-full h-24 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center p-2">
                    <img
                      src={getImageUrl(imagePaths.store_logo)}
                      alt="Store Logo"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
                {!imagePaths.store_logo && (
                  <div className="w-full h-24 bg-slate-50 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[10px] text-slate-400 font-bold">
                    No Custom Logo (Displays default icon)
                  </div>
                )}
              </div>

              {/* Store Favicon */}
              <div className="space-y-3">
                <label className="text-[9px] font-black text-slate-450 uppercase tracking-widest block">
                  Browser Favicon (.ico / .png)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  name="store_favicon"
                  onChange={handleFileChange}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none transition-all"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => saveImageSlot('store_favicon')}
                    disabled={savingSlots.store_favicon}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                  >
                    {savingSlots.store_favicon ? 'Saving...' : 'Save Favicon'}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImageSlot('store_favicon')}
                    disabled={!imagePaths.store_favicon || savingSlots.store_favicon}
                    className="flex-1 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                  >
                    Remove
                  </button>
                </div>
                {imagePaths.store_favicon && (
                  <div className="w-full h-24 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center p-2">
                    <img
                      src={getImageUrl(imagePaths.store_favicon)}
                      alt="Store Favicon"
                      className="h-10 w-10 object-contain"
                    />
                  </div>
                )}
                {!imagePaths.store_favicon && (
                  <div className="w-full h-24 bg-slate-50 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[10px] text-slate-400 font-bold">
                    No Custom Favicon
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Alert Scrollers */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Scrolling Marquee Header Alerts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div key={idx} className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">
                    Alert Bar Text #{idx}
                  </label>
                  <input
                    type="text"
                    name={`marquee_alert_${idx}`}
                    value={formData[`marquee_alert_${idx}`] || ''}
                    onChange={handleChange}
                    placeholder={`e.g. Alert text here`}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-4 py-2.5 text-xs font-semibold outline-none transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Banner Images */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Home Catalog Carousel Banners
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[1, 2, 3].map((idx) => {
                const key = `quick_order_banner_${idx}`;
                return (
                  <div key={idx} className="space-y-3">
                    <label className="text-[9px] font-black text-slate-450 uppercase tracking-widest block">
                      Home Banner #{idx}
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      name={key}
                      onChange={handleFileChange}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none transition-all"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => saveImageSlot(key)}
                        disabled={savingSlots[key]}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                      >
                        {savingSlots[key] ? 'Saving...' : 'Save Slot'}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeImageSlot(key)}
                        disabled={!imagePaths[key] || savingSlots[key]}
                        className="flex-1 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                      >
                        Remove
                      </button>
                    </div>
                    {imagePaths[key] && (
                      <div className="w-full h-32 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                        <img
                          src={getImageUrl(imagePaths[key])}
                          alt={`Home Banner ${idx}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    {!imagePaths[key] && (
                      <div className="w-full h-32 bg-slate-50 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[10px] text-slate-400 font-bold">
                        No Banner Uploaded
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Page Header Promotion Banners (About Us & Contact Us Banners) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              About Us Page Banner
            </h3>
            <div className="max-w-md">
              {[
                { key: 'about_banner', label: 'About Us Header Banner' },
              ].map((item) => (
                <div key={item.key} className="space-y-3">
                  <label className="text-[9px] font-black text-slate-450 uppercase tracking-widest block">
                    {item.label}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    name={item.key}
                    onChange={handleFileChange}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none transition-all"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveImageSlot(item.key)}
                      disabled={savingSlots[item.key]}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                    >
                      {savingSlots[item.key] ? 'Saving...' : 'Save Banner'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImageSlot(item.key)}
                      disabled={!imagePaths[item.key] || savingSlots[item.key]}
                      className="flex-1 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                    >
                      Remove
                    </button>
                  </div>
                  {imagePaths[item.key] && (
                    <div className="w-full h-32 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                      <img
                        src={getImageUrl(imagePaths[item.key])}
                        alt={item.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {!imagePaths[item.key] && (
                    <div className="w-full h-32 bg-slate-50 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[10px] text-slate-400 font-bold">
                      No Banner Set
                    </div>
                  )}
                </div>
              ))}
            </div>

            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pt-4 pb-3">
              Contact Us Page Banner
            </h3>
            <div className="max-w-md">
              {[
                { key: 'contact_banner', label: 'Contact Us Header Banner' },
              ].map((item) => (
                <div key={item.key} className="space-y-3">
                  <label className="text-[9px] font-black text-slate-450 uppercase tracking-widest block">
                    {item.label}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    name={item.key}
                    onChange={handleFileChange}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-crimson-400 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none transition-all"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveImageSlot(item.key)}
                      disabled={savingSlots[item.key]}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                    >
                      {savingSlots[item.key] ? 'Saving...' : 'Save Banner'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImageSlot(item.key)}
                      disabled={!imagePaths[item.key] || savingSlots[item.key]}
                      className="flex-1 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 text-white font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider transition-all"
                    >
                      Remove
                    </button>
                  </div>
                  {imagePaths[item.key] && (
                    <div className="w-full h-32 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                      <img
                        src={getImageUrl(imagePaths[item.key])}
                        alt={item.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {!imagePaths[item.key] && (
                    <div className="w-full h-32 bg-slate-50 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[10px] text-slate-400 font-bold">
                      No Banner Set
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end select-none">
            <button
              type="submit"
              disabled={saving}
              className="bg-crimson-600 hover:bg-crimson-500 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-widest shadow-md shadow-crimson-100 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {saving ? 'Saving changes...' : 'Save Branding & Customizations'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
