import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Loader2,
  LogIn,
  Pencil,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddProduct,
  useAdminProducts,
  useDeleteProduct,
  useIsAdmin,
  useStoreStats,
  useToggleProductActive,
  useUpdateProduct,
} from "../hooks/useQueries";

const EMPTY_PRODUCT: Omit<Product, "id"> = {
  title: "",
  description: "",
  imageUrl: "",
  originalPrice: 0,
  discountedPrice: 0,
  store: "Amazon",
  category: "Fashion",
  affiliateLink: "",
  rating: 4.5,
  reviewCount: BigInt(0),
  isFeatured: false,
  isActive: true,
};

function ProductForm({
  initial,
  onSave,
  onCancel,
  isPending,
}: {
  initial: Omit<Product, "id">;
  onSave: (p: Omit<Product, "id">) => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState(initial);
  const set = (key: keyof typeof form, val: unknown) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Label>Title</Label>
          <Input
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            data-ocid="admin.input"
          />
        </div>
        <div className="sm:col-span-2">
          <Label>Description</Label>
          <Input
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            data-ocid="admin.input"
          />
        </div>
        <div className="sm:col-span-2">
          <Label>Image URL</Label>
          <Input
            value={form.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label>Original Price (₹)</Label>
          <Input
            type="number"
            value={form.originalPrice}
            onChange={(e) => set("originalPrice", Number(e.target.value))}
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label>Discounted Price (₹)</Label>
          <Input
            type="number"
            value={form.discountedPrice}
            onChange={(e) => set("discountedPrice", Number(e.target.value))}
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label>Store</Label>
          <Select value={form.store} onValueChange={(v) => set("store", v)}>
            <SelectTrigger data-ocid="admin.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["Amazon", "Flipkart", "Myntra", "Pinterest"].map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Category</Label>
          <Select
            value={form.category}
            onValueChange={(v) => set("category", v)}
          >
            <SelectTrigger data-ocid="admin.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["Fashion", "Electronics", "Beauty", "Home", "Trending"].map(
                (c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label>Affiliate Link</Label>
          <Input
            value={form.affiliateLink}
            onChange={(e) => set("affiliateLink", e.target.value)}
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label>Rating</Label>
          <Input
            type="number"
            step="0.1"
            min="1"
            max="5"
            value={form.rating}
            onChange={(e) => set("rating", Number(e.target.value))}
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label>Review Count</Label>
          <Input
            type="number"
            value={form.reviewCount.toString()}
            onChange={(e) => set("reviewCount", BigInt(e.target.value || 0))}
            data-ocid="admin.input"
          />
        </div>
        <div className="flex items-center gap-3">
          <Switch
            checked={form.isFeatured}
            onCheckedChange={(v) => set("isFeatured", v)}
            data-ocid="admin.switch"
          />
          <Label>Featured</Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            checked={form.isActive}
            onCheckedChange={(v) => set("isActive", v)}
            data-ocid="admin.switch"
          />
          <Label>Active</Label>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <Button
          className="flex-1 bg-pink hover:bg-pink/90 text-white"
          onClick={() => onSave(form)}
          disabled={isPending}
          data-ocid="admin.save_button"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
          Save Product
        </Button>
        <Button
          variant="outline"
          onClick={onCancel}
          data-ocid="admin.cancel_button"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

export function Admin() {
  const { login, loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: products = [], isLoading: productsLoading } =
    useAdminProducts();
  const { data: storeStats = [] } = useStoreStats();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const toggleActive = useToggleProductActive();

  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const isLoggedIn = loginStatus === "success" && !!identity;

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-border rounded-2xl p-10 text-center max-w-sm w-full shadow-card"
          data-ocid="admin.dialog"
        >
          <div className="w-14 h-14 rounded-full bg-pink/10 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7 text-pink" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground text-sm mb-6">
            Sign in to manage products and view store analytics.
          </p>
          <Button
            className="w-full gap-2 bg-pink hover:bg-pink/90 text-white"
            onClick={() => login()}
            disabled={loginStatus === "logging-in"}
            data-ocid="admin.signin.button"
          >
            {loginStatus === "logging-in" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <LogIn className="w-4 h-4" />
            )}
            Sign In
          </Button>
          <a
            href="/"
            className="block mt-4 text-sm text-pink hover:underline"
            data-ocid="admin.link"
          >
            ← Back to Homepage
          </a>
        </motion.div>
      </main>
    );
  }

  if (!adminLoading && !isAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div
          className="bg-white border border-destructive/40 rounded-2xl p-10 text-center max-w-sm shadow-card"
          data-ocid="admin.error_state"
        >
          <ShieldAlert className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="text-xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground text-sm">
            You don't have admin privileges.
          </p>
          <a href="/" className="block mt-4 text-sm text-pink hover:underline">
            ← Back to Homepage
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink/10 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-pink" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Panel</h1>
              <p className="text-muted-foreground text-sm">
                Alfaiz Affiliate Management
              </p>
            </div>
          </div>
          <a
            href="/"
            className="text-sm text-pink hover:underline"
            data-ocid="admin.link"
          >
            ← Back to Site
          </a>
        </div>

        {/* Store stats */}
        {storeStats.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {storeStats.map(([store, count]) => (
              <div
                key={store}
                className="bg-white rounded-xl p-4 shadow-xs border border-border"
              >
                <p className="text-xs text-muted-foreground mb-1">{store}</p>
                <p className="text-2xl font-black text-pink">
                  {count.toString()}
                </p>
                <p className="text-xs text-muted-foreground">products</p>
              </div>
            ))}
          </div>
        )}

        {/* Products table */}
        <div className="bg-white rounded-2xl shadow-card border border-border overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-bold text-lg">Products ({products.length})</h2>
            <Dialog open={addOpen} onOpenChange={setAddOpen}>
              <DialogTrigger asChild>
                <Button
                  className="gap-2 bg-pink hover:bg-pink/90 text-white"
                  data-ocid="admin.open_modal_button"
                >
                  <Plus className="w-4 h-4" /> Add Product
                </Button>
              </DialogTrigger>
              <DialogContent
                className="max-w-lg max-h-[90vh] overflow-y-auto"
                data-ocid="admin.dialog"
              >
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                </DialogHeader>
                <ProductForm
                  initial={EMPTY_PRODUCT}
                  isPending={addProduct.isPending}
                  onCancel={() => setAddOpen(false)}
                  onSave={(p) => {
                    addProduct.mutate(
                      { id: BigInt(0), ...p },
                      {
                        onSuccess: () => {
                          setAddOpen(false);
                          toast.success("Product added!");
                        },
                        onError: () => toast.error("Failed to add product"),
                      },
                    );
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>

          {productsLoading ? (
            <div className="p-10 text-center" data-ocid="admin.loading_state">
              <Loader2 className="w-8 h-8 animate-spin text-pink mx-auto" />
            </div>
          ) : products.length === 0 ? (
            <div
              className="p-10 text-center text-muted-foreground"
              data-ocid="admin.empty_state"
            >
              No products yet. Add your first product!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Store</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Active</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product, i) => (
                    <TableRow
                      key={product.id.toString()}
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {product.imageUrl && (
                            <img
                              src={product.imageUrl}
                              alt={product.title}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          )}
                          <div>
                            <p className="font-semibold text-sm line-clamp-1">
                              {product.title}
                            </p>
                            <Badge variant="outline" className="text-xs mt-0.5">
                              {product.category}
                            </Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="text-xs">{product.store}</Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-bold text-pink text-sm">
                            ₹{product.discountedPrice}
                          </p>
                          <p className="text-xs text-muted-foreground line-through">
                            ₹{product.originalPrice}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={product.isActive}
                          onCheckedChange={() =>
                            toggleActive.mutate(product.id, {
                              onSuccess: () => toast.success("Updated!"),
                            })
                          }
                          data-ocid={`admin.switch.${i + 1}`}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog
                            open={editProduct?.id === product.id}
                            onOpenChange={(open) =>
                              !open && setEditProduct(null)
                            }
                          >
                            <DialogTrigger asChild>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => setEditProduct(product)}
                                data-ocid={`admin.edit_button.${i + 1}`}
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent
                              className="max-w-lg max-h-[90vh] overflow-y-auto"
                              data-ocid="admin.dialog"
                            >
                              <DialogHeader>
                                <DialogTitle>Edit Product</DialogTitle>
                              </DialogHeader>
                              {editProduct && (
                                <ProductForm
                                  initial={editProduct}
                                  isPending={updateProduct.isPending}
                                  onCancel={() => setEditProduct(null)}
                                  onSave={(p) => {
                                    updateProduct.mutate(
                                      {
                                        id: editProduct.id,
                                        product: { ...editProduct, ...p },
                                      },
                                      {
                                        onSuccess: () => {
                                          setEditProduct(null);
                                          toast.success("Product updated!");
                                        },
                                        onError: () =>
                                          toast.error("Failed to update"),
                                      },
                                    );
                                  }}
                                />
                              )}
                            </DialogContent>
                          </Dialog>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() =>
                              deleteProduct.mutate(product.id, {
                                onSuccess: () => toast.success("Deleted!"),
                                onError: () => toast.error("Failed to delete"),
                              })
                            }
                            data-ocid={`admin.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
