'use client';

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type OrderStatus = "pending" | "confirmed" | "delivered" | "cancelled";
type Order = {
  id: number;
  created_at: string;
  first_name: string;
  phone_number: string;
  city: string;
  commune: string;
  basket_name: string;
  quantity_basket: number;
  price_basket: string | number;
  size: string;
  status: OrderStatus;
};

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: number;
  is_in_promotion: boolean;
  is_best_seller: boolean;
  offer_price: number | null;
  images: string[];
  sizes: number[];
  sold_out_sizes: number[];
};

type ProductDraft = Omit<Product, "id">;

const ORDER_STATUSES: OrderStatus[] = ["pending", "confirmed", "delivered", "cancelled"];

const defaultDraft: ProductDraft = {
  title: "",
  price: 0,
  image: "",
  rating: 0,
  is_in_promotion: false,
  is_best_seller: false,
  offer_price: null,
  images: [],
  sizes: [],
  sold_out_sizes: [],
};

const toCsv = (arr: (string | number)[]) => arr.join(", ");
const toStringArray = (value: string) => value.split(",").map((x) => x.trim()).filter(Boolean);
const toNumberArray = (value: string) => value.split(",").map((x) => Number(x.trim())).filter((x) => !Number.isNaN(x));

export default function AdminPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [draft, setDraft] = useState<ProductDraft>(defaultDraft);

  const headersWithJson = (): HeadersInit => ({ "Content-Type": "application/json" });

  const loadOrders = async () => {
    try {
      setOrdersLoading(true);
      setOrdersError("");
      const res = await fetch("/api/admin/orders");
      if (res.status === 401) {
        router.push("/admin-login");
        return;
      }
      if (!res.ok) {
        const message = await res.text();
        throw new Error(`Orders API ${res.status}: ${message || "Unknown error"}`);
      }
      setOrders(await res.json());
    } catch (error) {
      setOrders([]);
      setOrdersError(error instanceof Error ? error.message : "Unable to load orders.");
    } finally {
      setOrdersLoading(false);
    }
  };

  const loadProducts = async () => {
    try {
      setProductsLoading(true);
      setProductsError("");
      const res = await fetch("/api/admin/products");
      if (res.status === 401) {
        router.push("/admin-login");
        return;
      }
      if (!res.ok) {
        const message = await res.text();
        throw new Error(`Products API ${res.status}: ${message || "Unknown error"}`);
      }
      const data = await res.json();
      setProducts(
        data.map((p: Product) => ({
          ...p,
          price: Number(p.price),
          rating: Number(p.rating || 0),
          is_best_seller: Boolean(p.is_best_seller),
          offer_price: p.offer_price === null ? null : Number(p.offer_price),
          images: Array.isArray(p.images) ? p.images : [],
          sizes: Array.isArray(p.sizes) ? p.sizes.map(Number) : [],
          sold_out_sizes: Array.isArray(p.sold_out_sizes) ? p.sold_out_sizes.map(Number) : [],
        }))
      );
    } catch (error) {
      setProducts([]);
      setProductsError(error instanceof Error ? error.message : "Unable to load products.");
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        order.first_name.toLowerCase().includes(q) ||
        order.phone_number.toLowerCase().includes(q) ||
        order.city.toLowerCase().includes(q) ||
        order.commune.toLowerCase().includes(q) ||
        order.basket_name.toLowerCase().includes(q) ||
        String(order.id).includes(q);
      return (statusFilter === "all" || order.status === statusFilter) && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  const updateOrderStatus = async (id: number, status: OrderStatus) => {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: headersWithJson(),
        body: JSON.stringify({ id, status }),
      });
      if (res.status === 401) {
        router.push("/admin-login");
        return;
      }
      if (!res.ok) throw new Error("Failed");
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    } catch {
      setOrdersError("Could not update order status.");
    }
  };

  const createProduct = async () => {
    try {
      setProductsError("");
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: headersWithJson(),
        body: JSON.stringify(draft),
      });
      if (res.status === 401) {
        router.push("/admin-login");
        return;
      }
      if (!res.ok) throw new Error("Failed");
      const created = await res.json();
      setProducts((prev) => [created, ...prev]);
      setDraft(defaultDraft);
    } catch {
      setProductsError("Failed to create product.");
    }
  };

  const saveProduct = async (product: Product) => {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: headersWithJson(),
        body: JSON.stringify(product),
      });
      if (res.status === 401) {
        router.push("/admin-login");
        return;
      }
      if (!res.ok) throw new Error("Failed");
      const updated = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === product.id ? updated : p)));
    } catch {
      setProductsError(`Failed to save product #${product.id}.`);
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (res.status === 401) {
        router.push("/admin-login");
        return;
      }
      if (!res.ok) throw new Error("Failed");
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setProductsError(`Failed to delete product #${id}.`);
    }
  };

  const lockAdmin = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin-login");
  };

  const updateLocalProduct = (id: number, patch: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <section className="mx-auto max-w-7xl space-y-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-sm text-slate-500">Orders and products management.</p>
          </div>
          <div className="flex flex-col gap-2 md:flex-row">
            <button onClick={loadOrders} className="h-10 rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white hover:bg-orange-600">Reload Orders</button>
            <button onClick={loadProducts} className="h-10 rounded-lg bg-slate-700 px-4 text-sm font-semibold text-white hover:bg-slate-800">Reload Products</button>
            <button onClick={lockAdmin} className="h-10 rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700">Lock Admin</button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-800">Orders</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, phone, city, product, or order ID"
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm md:col-span-2"
            />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as "all" | OrderStatus)} className="h-10 rounded-lg border border-slate-300 px-3 text-sm">
              <option value="all">All statuses</option>
              {ORDER_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
          {ordersError ? <p className="rounded bg-rose-50 p-2 text-sm text-rose-700">{ordersError}</p> : null}
          {ordersLoading ? (
            <p className="text-sm text-slate-500">Loading orders...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-2 py-2">ID</th><th className="px-2 py-2">Customer</th><th className="px-2 py-2">Phone</th><th className="px-2 py-2">Location</th><th className="px-2 py-2">Product</th><th className="px-2 py-2">Qty</th><th className="px-2 py-2">Size</th><th className="px-2 py-2">Total</th><th className="px-2 py-2">Date</th><th className="px-2 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => {
                    const total = Number(order.price_basket) * Number(order.quantity_basket);
                    return (
                      <tr key={order.id} className="border-t border-slate-100">
                        <td className="px-2 py-2">#{order.id}</td>
                        <td className="px-2 py-2">{order.first_name}</td>
                        <td className="px-2 py-2">{order.phone_number}</td>
                        <td className="px-2 py-2">{order.city}, {order.commune}</td>
                        <td className="px-2 py-2">{order.basket_name}</td>
                        <td className="px-2 py-2">{order.quantity_basket}</td>
                        <td className="px-2 py-2">{order.size}</td>
                        <td className="px-2 py-2">{Number.isNaN(total) ? "-" : `${total} DA`}</td>
                        <td className="px-2 py-2">{new Date(order.created_at).toLocaleString()}</td>
                        <td className="px-2 py-2">
                          <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)} className="rounded border border-slate-300 px-2 py-1 text-xs">
                            {ORDER_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-800">Products</h2>
          {productsError ? <p className="rounded bg-rose-50 p-2 text-sm text-rose-700">{productsError}</p> : null}

          <div className="grid gap-2 rounded-lg border border-slate-200 p-3 md:grid-cols-6">
            <input value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} placeholder="Nom produit (ex: Air Jordan 1 High Mocha)" className="h-9 rounded border px-2 text-sm md:col-span-2" />
            <input value={draft.price} onChange={(e) => setDraft((d) => ({ ...d, price: Number(e.target.value) || 0 }))} placeholder="Prix DA (ex: 15000)" className="h-9 rounded border px-2 text-sm" />
            <input value={draft.image} onChange={(e) => setDraft((d) => ({ ...d, image: e.target.value }))} placeholder="Image principale (ex: /1.webp)" className="h-9 rounded border px-2 text-sm md:col-span-2" />
            <input value={draft.rating} onChange={(e) => setDraft((d) => ({ ...d, rating: Number(e.target.value) || 0 }))} placeholder="Note /5 (ex: 4.7)" className="h-9 rounded border px-2 text-sm" />
            <input value={toCsv(draft.images)} onChange={(e) => setDraft((d) => ({ ...d, images: toStringArray(e.target.value) }))} placeholder="Images galerie, separees par virgule (ex: /1.webp, /2.webp)" className="h-9 rounded border px-2 text-sm md:col-span-3" />
            <input value={toCsv(draft.sizes)} onChange={(e) => setDraft((d) => ({ ...d, sizes: toNumberArray(e.target.value) }))} placeholder="Tailles (ex: 39,40,41,42)" className="h-9 rounded border px-2 text-sm md:col-span-1" />
            <input value={toCsv(draft.sold_out_sizes)} onChange={(e) => setDraft((d) => ({ ...d, sold_out_sizes: toNumberArray(e.target.value) }))} placeholder="Tailles epuisees (ex: 39,40)" className="h-9 rounded border px-2 text-sm md:col-span-1" />
            <input value={draft.offer_price ?? ""} onChange={(e) => setDraft((d) => ({ ...d, offer_price: e.target.value ? Number(e.target.value) : null }))} placeholder="Prix promo optionnel (ex: 13000)" className="h-9 rounded border px-2 text-sm md:col-span-1" />
            <label className="flex items-center gap-2 text-sm md:col-span-1">
              <input type="checkbox" checked={draft.is_in_promotion} onChange={(e) => setDraft((d) => ({ ...d, is_in_promotion: e.target.checked }))} />
              Promotion
            </label>
            <label className="flex items-center gap-2 text-sm md:col-span-1">
              <input type="checkbox" checked={draft.is_best_seller} onChange={(e) => setDraft((d) => ({ ...d, is_best_seller: e.target.checked }))} />
              Best Seller
            </label>
            <button onClick={createProduct} className="h-9 rounded bg-emerald-600 px-3 text-sm font-semibold text-white hover:bg-emerald-700 md:col-span-1">Add Product</button>
          </div>

          {productsLoading ? (
            <p className="text-sm text-slate-500">Loading products...</p>
          ) : (
            <div className="space-y-2">
              {products.map((product) => (
                <div key={product.id} className="grid gap-2 rounded-lg border border-slate-200 p-3 md:grid-cols-12">
                  <div className="text-xs font-semibold text-slate-500 md:col-span-1">#{product.id}</div>
                  <input value={product.title} onChange={(e) => updateLocalProduct(product.id, { title: e.target.value })} className="h-9 rounded border px-2 text-sm md:col-span-2" />
                  <input value={product.price} onChange={(e) => updateLocalProduct(product.id, { price: Number(e.target.value) || 0 })} className="h-9 rounded border px-2 text-sm md:col-span-1" />
                  <input value={product.image} onChange={(e) => updateLocalProduct(product.id, { image: e.target.value })} className="h-9 rounded border px-2 text-sm md:col-span-2" />
                  <input value={product.rating} onChange={(e) => updateLocalProduct(product.id, { rating: Number(e.target.value) || 0 })} className="h-9 rounded border px-2 text-sm md:col-span-1" />
                  <input value={toCsv(product.sizes)} onChange={(e) => updateLocalProduct(product.id, { sizes: toNumberArray(e.target.value) })} className="h-9 rounded border px-2 text-sm md:col-span-1" />
                  <input value={toCsv(product.sold_out_sizes)} onChange={(e) => updateLocalProduct(product.id, { sold_out_sizes: toNumberArray(e.target.value) })} className="h-9 rounded border px-2 text-sm md:col-span-1" />
                  <label className="flex items-center gap-2 text-sm md:col-span-1"><input type="checkbox" checked={product.is_in_promotion} onChange={(e) => updateLocalProduct(product.id, { is_in_promotion: e.target.checked })} />Promo</label>
                  <label className="flex items-center gap-2 text-sm md:col-span-1"><input type="checkbox" checked={product.is_best_seller} onChange={(e) => updateLocalProduct(product.id, { is_best_seller: e.target.checked })} />Best</label>
                  <button onClick={() => router.push(`/sneakers/${product.id}`)} className="h-9 rounded bg-violet-600 px-2 text-xs font-semibold text-white hover:bg-violet-700 md:col-span-1">View</button>
                  <button onClick={() => saveProduct(product)} className="h-9 rounded bg-blue-600 px-2 text-xs font-semibold text-white hover:bg-blue-700 md:col-span-1">Save</button>
                  <button onClick={() => deleteProduct(product.id)} className="h-9 rounded bg-rose-600 px-2 text-xs font-semibold text-white hover:bg-rose-700 md:col-span-1">Delete</button>
                  <input value={toCsv(product.images)} onChange={(e) => updateLocalProduct(product.id, { images: toStringArray(e.target.value) })} placeholder="Galerie: /1.webp, /2.webp, /3.webp" className="h-9 rounded border px-2 text-sm md:col-span-8" />
                  <input value={product.offer_price ?? ""} onChange={(e) => updateLocalProduct(product.id, { offer_price: e.target.value ? Number(e.target.value) : null })} placeholder="Prix promo (optionnel)" className="h-9 rounded border px-2 text-sm md:col-span-2" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
