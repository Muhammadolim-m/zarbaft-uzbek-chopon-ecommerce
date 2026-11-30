import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Upload,
  X,
  Star,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const ALL_COLORS = ['Emerald', 'Royal Gold', 'Ivory', 'Cream', 'Beige', 'Midnight', 'Burgundy'];

const emptyForm = {
  name: '',
  description: '',
  price: '',
  discountPrice: '',
  category: '',
  sizes: ['M', 'L', 'XL'],
  colors: ['Emerald'],
  stock: 10,
  material: 'Handwoven Silk & Cotton',
  isFeatured: false,
  isActive: true,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [newFiles, setNewFiles] = useState([]);
  const [newPreviews, setNewPreviews] = useState([]);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get(`/products?includeInactive=true&limit=100&search=${encodeURIComponent(search)}`),
        api.get('/categories?all=true'),
      ]);
      setProducts(prodRes.data.products || []);
      setCategories(catRes.data.categories || []);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadData, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const openModal = (product = null) => {
    setEditingProduct(product);
    if (product) {
      setForm({
        name: product.name,
        description: product.description,
        price: product.price,
        discountPrice: product.discountPrice || '',
        category: product.category?._id || product.category || '',
        sizes: product.sizes || [],
        colors: product.colors || [],
        stock: product.stock,
        material: product.material || '',
        isFeatured: Boolean(product.isFeatured),
        isActive: Boolean(product.isActive),
      });
    } else {
      setForm({
        ...emptyForm,
        category: categories[0]?._id || '',
      });
    }
    setNewFiles([]);
    setNewPreviews([]);
    setModalOpen(true);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setNewFiles((prev) => [...prev, ...files]);
    setNewPreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
  };

  const removeNewPreview = (idx) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== idx));
    setNewPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const toggleArrayItem = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((v) => v !== value) : [...prev[field], value],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('description', form.description);
      fd.append('price', form.price);
      fd.append('discountPrice', form.discountPrice === '' ? '' : form.discountPrice);
      fd.append('category', form.category);
      fd.append('sizes', JSON.stringify(form.sizes));
      fd.append('colors', JSON.stringify(form.colors));
      fd.append('stock', form.stock);
      fd.append('material', form.material);
      fd.append('isFeatured', form.isFeatured);
      fd.append('isActive', form.isActive);

      newFiles.forEach((file) => fd.append('images', file));

      if (editingProduct) {
        const res = await api.put(`/products/${editingProduct._id}`, fd);
        setEditingProduct(res.data.product);
        toast.success('Chopon updated in MongoDB & live store');
      } else {
        await api.post('/products', fd);
        toast.success('New chopon published to store');
      }

      setModalOpen(false);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleReplaceExistingImage = async (imageId, file) => {
    if (!editingProduct || !file) return;
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await api.put(`/products/${editingProduct._id}/images/${imageId}`, fd);
      setEditingProduct(res.data.product);
      toast.success('Image replaced in Cloudinary');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to replace image');
    }
  };

  const handleDeleteExistingImage = async (imageId) => {
    if (!editingProduct) return;
    try {
      const res = await api.delete(`/products/${editingProduct._id}/images/${imageId}`);
      setEditingProduct(res.data.product);
      toast.success('Image removed from Cloudinary');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete image');
    }
  };

  const handleDeleteProduct = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/products/${deleteTarget._id}`);
      toast.success('Chopon deleted');
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete product');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-emerald-deep">
            Chopon Products
          </h2>
          <p className="text-xs text-emerald-deep/60">
            Manage pricing, stock, Cloudinary images, and availability
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-emerald-deep/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chopons..."
              className="pl-10 pr-4 py-2 rounded-full bg-white border border-sand text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-royal text-gold text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition"
          >
            <Plus className="w-4 h-4" /> Add Chopon
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream-warm border-b border-sand text-xs uppercase tracking-wider text-emerald-deep/70">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Stock</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-emerald-deep/60">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-emerald-deep/60">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-cream/50">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            p.images?.[0]?.url ||
                            'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=200&q=80'
                          }
                          alt={p.name}
                          className="w-12 h-14 rounded-lg object-cover bg-cream-warm border border-sand"
                        />
                        <div>
                          <div className="flex items-center gap-1.5 font-semibold text-emerald-deep">
                            {p.name}
                            {p.isFeatured && <Star className="w-3.5 h-3.5 text-gold fill-current" />}
                          </div>
                          <p className="text-xs text-emerald-deep/55">
                            {p.sizes?.join(', ')} · {p.colors?.join(', ')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-emerald-deep/80">{p.category?.name}</td>
                    <td className="px-5 py-3.5">
                      {p.discountPrice ? (
                        <div>
                          <span className="font-bold text-emerald-royal">${p.discountPrice}</span>
                          <span className="ml-1.5 text-xs line-through text-emerald-deep/45">
                            ${p.price}
                          </span>
                        </div>
                      ) : (
                        <span className="font-bold text-emerald-royal">${p.price}</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`font-semibold ${
                          p.stock <= 3 ? 'text-red-600' : 'text-emerald-deep'
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          p.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openModal(p)}
                          className="p-2 rounded-lg border border-sand text-emerald-deep hover:border-gold"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          className="p-2 rounded-lg border border-sand text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-emerald-deep/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-sand">
              <h3 className="font-serif text-2xl font-semibold text-emerald-deep">
                {editingProduct ? `Edit: ${editingProduct.name}` : 'Add New Chopon'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                    Regular Price ($) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                    Discount Price ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.discountPrice}
                    onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-1">
                  Material & Craftsmanship
                </label>
                <input
                  type="text"
                  value={form.material}
                  onChange={(e) => setForm({ ...form, material: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand text-sm focus:outline-none focus:border-gold"
                />
              </div>

              {/* Sizes & Colors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
                    Available Sizes
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ALL_SIZES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleArrayItem('sizes', s)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                          form.sizes.includes(s)
                            ? 'bg-emerald-royal text-gold border-emerald-royal'
                            : 'border-sand text-emerald-deep'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
                    Available Colors
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ALL_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => toggleArrayItem('colors', c)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                          form.colors.includes(c)
                            ? 'bg-emerald-royal text-gold border-emerald-royal'
                            : 'border-sand text-emerald-deep'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="w-4 h-4 accent-emerald-royal"
                  />
                  Featured Chopon
                </label>

                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 accent-emerald-royal"
                  />
                  Active (Visible in Store)
                </label>
              </div>

              {/* Existing Cloudinary Images (Edit mode) */}
              {editingProduct?.images?.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
                    Existing Product Images (Replace or Delete)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {editingProduct.images.map((img) => (
                      <div
                        key={img._id}
                        className="relative group rounded-xl overflow-hidden border border-sand aspect-square bg-cream-warm"
                      >
                        <img src={img.url} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                          <label
                            title="Replace Image"
                            className="p-2 rounded-full bg-white text-emerald-deep cursor-pointer hover:bg-gold"
                          >
                            <RefreshCw className="w-4 h-4" />
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleReplaceExistingImage(img._id, e.target.files?.[0])
                              }
                            />
                          </label>
                          <button
                            type="button"
                            title="Delete Image"
                            onClick={() => handleDeleteExistingImage(img._id)}
                            className="p-2 rounded-full bg-red-600 text-white hover:bg-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload Multiple New Images */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep/70 mb-2">
                  Upload New Images (Multiple Supported · Cloudinary)
                </label>
                {newPreviews.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-3">
                    {newPreviews.map((url, idx) => (
                      <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gold">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeNewPreview(idx)}
                          className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gold cursor-pointer hover:bg-cream text-xs font-semibold text-emerald-royal">
                  <Upload className="w-4 h-4" />
                  Select Images from Computer
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="pt-4 border-t border-sand flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-sand text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-royal text-gold text-sm font-semibold disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Chopon"
        message={`Delete "${deleteTarget?.name}" and remove all its images from Cloudinary?`}
        confirmText="Delete"
        onConfirm={handleDeleteProduct}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
