import { injectQuery as __vite__injectQuery } from "/@vite/client";import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/main.js");import {
  NotificationService
} from "/chunk-4PL4KXT4.js";
import {
  HomeServ
} from "/chunk-VQ5IMRT4.js";
import "/chunk-TIGALNLK.js";
import {
  Auth
} from "/chunk-YY4VA5B2.js";
import {
  FavServ,
  ProductCard
} from "/chunk-DYJQFDBA.js";
import {
  BranchServ
} from "/chunk-EWRGG2Z7.js";
import {
  CartServ
} from "/chunk-COFOYDB4.js";
import {
  ProductServ
} from "/chunk-ZIGDPGGV.js";
import {
  __spreadProps,
  __spreadValues
} from "/chunk-CZJLB7T5.js";

// src/main.ts
import { bootstrapApplication } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_platform-browser.js?v=0a9511d4";

// src/app/app.config.ts
import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { provideRouter } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";

// src/app/components/pages/single-product/single-product.ts
import { Component, computed, inject as inject2, signal } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { ActivatedRoute } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import { Location, CommonModule } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";

// src/app/services/review-serv.ts
import { HttpClient } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common_http.js?v=0a9511d4";
import { inject, Injectable } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { catchError, of } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/rxjs.js?v=0a9511d4";
import * as i0 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var ReviewServ = class _ReviewServ {
  apidata = "http://localhost:5062/api/Reviews";
  http = inject(HttpClient);
  getAuthHeaders() {
    const token = localStorage.getItem("token") || localStorage.getItem("userToken") || localStorage.getItem("Token");
    let cleanToken = token;
    if (cleanToken && cleanToken.startsWith('"') && cleanToken.endsWith('"')) {
      cleanToken = cleanToken.slice(1, -1);
    }
    return {
      headers: {
        "Authorization": `Bearer ${cleanToken || ""}`
      }
    };
  }
  getProductReviews(productId) {
    return this.http.get(`${this.apidata}/product/${productId}`).pipe(catchError((err) => {
      console.error("CRITICAL: Product review error body:", err.error);
      return of([]);
    }));
  }
  getReviewStatus(productId) {
    return this.http.get(`${this.apidata}/status/${productId}`, this.getAuthHeaders()).pipe(catchError((err) => {
      console.error("CRITICAL: Review status error body:", err.error);
      return of({ canReview: false, message: "Could not verify purchase status.", isVerifiedPurchase: false });
    }));
  }
  addReview(dto) {
    return this.http.post(this.apidata, dto, this.getAuthHeaders()).pipe(catchError((err) => {
      console.error("Error adding review:", err);
      alert(err.error?.message || "Failed to add review");
      return of(null);
    }));
  }
  static \u0275fac = function ReviewServ_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReviewServ)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({ token: _ReviewServ, factory: _ReviewServ.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ReviewServ, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/components/pages/single-product/single-product.ts
import { FormsModule } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_forms.js?v=0a9511d4";
import * as i02 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i1 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";
import * as i2 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_forms.js?v=0a9511d4";
var _c0 = () => [1, 2, 3, 4, 5];
var _forTrack0 = ($index, $item) => $item.id;
function SingleProduct_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 10);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", ctx_r1.perdiscount(), "% OFF ");
  }
}
function SingleProduct_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 59);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275pipe(2, "number");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 60);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275pipe(5, "number");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "div", 61);
    i02.\u0275\u0275element(7, "i", 62);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275pipe(9, "number");
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", i02.\u0275\u0275pipeBind2(2, 3, (tmp_2_0 = ctx_r1.ProductById()) == null ? null : tmp_2_0.discountPrice, "1.0-0"), " EGP ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1("", i02.\u0275\u0275pipeBind2(5, 6, (tmp_3_0 = ctx_r1.ProductById()) == null ? null : tmp_3_0.price, "1.0-0"), " EGP");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1("You save ", i02.\u0275\u0275pipeBind2(9, 9, ctx_r1.discount(), "1.0-0"), " EGP ");
  }
}
function SingleProduct_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 17);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275pipe(2, "number");
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", i02.\u0275\u0275pipeBind2(2, 1, (tmp_2_0 = ctx_r1.ProductById()) == null ? null : tmp_2_0.price, "1.0-0"), " EGP ");
  }
}
function SingleProduct_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 25);
    i02.\u0275\u0275element(1, "i", 63);
    i02.\u0275\u0275text(2, "In Stock ");
    i02.\u0275\u0275elementEnd();
  }
}
function SingleProduct_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 26);
    i02.\u0275\u0275element(1, "i", 64);
    i02.\u0275\u0275text(2, "Out of Stock ");
    i02.\u0275\u0275elementEnd();
  }
}
function SingleProduct_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "label", 28);
    i02.\u0275\u0275text(1, " Quantity ");
    i02.\u0275\u0275elementStart(2, "span", 65);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" (Available: ", (tmp_2_0 = ctx_r1.ProductById()) == null ? null : tmp_2_0.stock == null ? null : tmp_2_0.stock[0] == null ? null : tmp_2_0.stock[0].quantity, ") ");
  }
}
function SingleProduct_For_60_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "i", 46);
  }
}
function SingleProduct_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 51)(1, "p", 66);
    i02.\u0275\u0275text(2, "Only verified buyers can review this product.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "a", 67);
    i02.\u0275\u0275text(4, "Login to Review");
    i02.\u0275\u0275elementEnd()();
  }
}
function SingleProduct_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 52)(1, "p", 47);
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.reviewStatus().message);
  }
}
function SingleProduct_Conditional_70_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 74);
    i02.\u0275\u0275listener("click", function SingleProduct_Conditional_70_For_6_Template_button_click_0_listener() {
      const star_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r1.setRating(star_r6));
    });
    i02.\u0275\u0275element(1, "i");
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const star_r6 = ctx.$implicit;
    const ctx_r1 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classMap(star_r6 <= ctx_r1.newReview().rating ? "fa-solid fa-star text-[var(--star-color, #ffc107)]" : "fa-regular fa-star text-gray-300");
  }
}
function SingleProduct_Conditional_70_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "i", 75);
    i02.\u0275\u0275text(1, "Submitting... ");
  }
}
function SingleProduct_Conditional_70_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Submit Review ");
  }
}
function SingleProduct_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "form", 68);
    i02.\u0275\u0275listener("submit", function SingleProduct_Conditional_70_Template_form_submit_0_listener() {
      i02.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.submitReview());
    });
    i02.\u0275\u0275elementStart(1, "div")(2, "label", 69);
    i02.\u0275\u0275text(3, "Your Rating");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "div", 70);
    i02.\u0275\u0275repeaterCreate(5, SingleProduct_Conditional_70_For_6_Template, 2, 2, "button", 71, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div")(8, "label", 69);
    i02.\u0275\u0275text(9, "Comment");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "textarea", 72);
    i02.\u0275\u0275twoWayListener("ngModelChange", function SingleProduct_Conditional_70_Template_textarea_ngModelChange_10_listener($event) {
      i02.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.newReview().comment, $event) || (ctx_r1.newReview().comment = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "button", 73);
    i02.\u0275\u0275conditionalCreate(12, SingleProduct_Conditional_70_Conditional_12_Template, 2, 0)(13, SingleProduct_Conditional_70_Conditional_13_Template, 1, 0);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(3, _c0));
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.newReview().comment);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("disabled", ctx_r1.isSubmittingReview());
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ctx_r1.isSubmittingReview() ? 12 : 13);
  }
}
function SingleProduct_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 54);
    i02.\u0275\u0275element(1, "i", 76);
    i02.\u0275\u0275elementStart(2, "p", 77);
    i02.\u0275\u0275text(3, "No reviews yet. Be the first to share your thoughts!");
    i02.\u0275\u0275elementEnd()();
  }
}
function SingleProduct_Conditional_73_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 84);
    i02.\u0275\u0275element(1, "i", 89);
    i02.\u0275\u0275text(2, " Verified Purchase ");
    i02.\u0275\u0275elementEnd();
  }
}
function SingleProduct_Conditional_73_For_1_For_12_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const star_r7 = ctx.$implicit;
    const review_r8 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275classMap(star_r7 <= review_r8.rating ? "fa-solid fa-star" : "fa-regular fa-star opacity-30");
  }
}
function SingleProduct_Conditional_73_For_1_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 78)(1, "div", 79)(2, "div", 80)(3, "div", 81);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "div")(6, "div", 82)(7, "span", 83);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(9, SingleProduct_Conditional_73_For_1_Conditional_9_Template, 3, 0, "span", 84);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "div", 85);
    i02.\u0275\u0275repeaterCreate(11, SingleProduct_Conditional_73_For_1_For_12_Template, 1, 2, "i", 86, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(13, "span", 87);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275pipe(15, "date");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(16, "p", 88);
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const review_r8 = ctx.$implicit;
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", review_r8.userName.charAt(0).toUpperCase(), " ");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(review_r8.userName);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(review_r8.isVerifiedPurchase ? 9 : -1);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(8, _c0));
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", i02.\u0275\u0275pipeBind2(15, 5, review_r8.createdAt, "MMM dd, yyyy"), " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(' "', review_r8.comment, '" ');
  }
}
function SingleProduct_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275repeaterCreate(0, SingleProduct_Conditional_73_For_1_Template, 18, 9, "div", 78, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275repeater(ctx_r1.reviews());
  }
}
function SingleProduct_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 56)(1, "div", 90);
    i02.\u0275\u0275element(2, "i", 91);
    i02.\u0275\u0275elementStart(3, "h2", 92);
    i02.\u0275\u0275text(4, "Related Products");
    i02.\u0275\u0275elementEnd()()();
  }
}
function SingleProduct_For_78_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "app-product-card", 58);
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    i02.\u0275\u0275property("productdata", item_r9);
  }
}
var SingleProduct = class _SingleProduct {
  productId;
  productServ = inject2(ProductServ);
  cartServ = inject2(CartServ);
  favServ = inject2(FavServ);
  homeServ = inject2(HomeServ);
  activeRoute = inject2(ActivatedRoute);
  location = inject2(Location);
  reviewServ = inject2(ReviewServ);
  auth = inject2(Auth);
  ProductById = signal(null, __spreadValues({}, ngDevMode ? { debugName: "ProductById" } : {}));
  reviews = signal([], __spreadValues({}, ngDevMode ? { debugName: "reviews" } : {}));
  reviewStatus = signal({ canReview: false, message: "", isVerifiedPurchase: false }, __spreadValues({}, ngDevMode ? { debugName: "reviewStatus" } : {}));
  newReview = signal({ rating: 5, comment: "" }, __spreadValues({}, ngDevMode ? { debugName: "newReview" } : {}));
  isSubmittingReview = signal(false, __spreadValues({}, ngDevMode ? { debugName: "isSubmittingReview" } : {}));
  isLoggedIn = signal(false, __spreadValues({}, ngDevMode ? { debugName: "isLoggedIn" } : {}));
  discount = signal(0, __spreadValues({}, ngDevMode ? { debugName: "discount" } : {}));
  perdiscount = signal(0, __spreadValues({}, ngDevMode ? { debugName: "perdiscount" } : {}));
  quantityNum = signal(1, __spreadValues({}, ngDevMode ? { debugName: "quantityNum" } : {}));
  productsByCategory = [];
  relatedProducts = signal([], __spreadValues({}, ngDevMode ? { debugName: "relatedProducts" } : {}));
  isFav;
  showDiscount = computed(() => {
    const product = this.ProductById();
    return product !== null && product.discountPrice !== void 0 && product.price !== void 0 && product.discountPrice < product.price && this.discount() > 0;
  }, __spreadValues({}, ngDevMode ? { debugName: "showDiscount" } : {}));
  ngOnInit() {
    const token = localStorage.getItem("token") || localStorage.getItem("userToken") || localStorage.getItem("Token");
    this.isLoggedIn.set(!!token);
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.activeRoute.paramMap.subscribe((params) => {
      this.productId = Number(params.get("id"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      this.productServ.getProductById(this.productId).subscribe({
        next: (product) => {
          if (product) {
            this.ProductById.set(product);
            this.loadReviews();
            this.checkReviewStatus();
            if (product.discountPrice) {
              if (product.price < product.discountPrice) {
                const originalPrice = product.discountPrice;
                const discountedPrice = product.price;
                const discountAmount = originalPrice - discountedPrice;
                this.discount.set(Math.max(0, discountAmount));
                this.perdiscount.set(Math.round((originalPrice - discountedPrice) / originalPrice * 100));
                const tempPrice = product.price;
                product.price = product.discountPrice;
                product.discountPrice = tempPrice;
              } else if (product.discountPrice < product.price) {
                const discountAmount = product.price - product.discountPrice;
                this.discount.set(Math.max(0, discountAmount));
                this.perdiscount.set(Math.round((product.price - product.discountPrice) / product.price * 100));
              } else {
                this.discount.set(0);
                this.perdiscount.set(0);
              }
            } else {
              this.discount.set(0);
              this.perdiscount.set(0);
            }
            this.productServ.getProductByCategory(product.categoryId).subscribe({
              next: (categoryProducts) => {
                this.productsByCategory = categoryProducts.filter((item) => item.id !== this.productId).slice(0, 8);
                this.relatedProducts.set(this.productsByCategory);
              },
              error: (err) => {
                console.error("Error loading related products:", err);
              }
            });
          }
        },
        error: (err) => {
          console.error("Error loading product:", err);
        }
      });
    });
    this.isFav = computed(() => this.favServ.favlist().some((f) => f.id === this.ProductById()?.id), __spreadValues({}, ngDevMode ? { debugName: "isFav" } : {}));
  }
  goBack() {
    this.location.back();
  }
  decQuantity(quantity) {
    if (+quantity <= 0) {
      return;
    } else {
      this.quantityNum.set(Number(+quantity - 1));
    }
  }
  incQuantity(quantity) {
    this.quantityNum.set(Number(+quantity + 1));
  }
  addTocart(id, quantity) {
    this.cartServ.addtocart(id, +quantity);
  }
  addToFav(id) {
    this.favServ.addToFav(id);
  }
  getProductImage(product) {
    if (!product)
      return "";
    if (product.imageUrl) {
      if (product.imageUrl.startsWith("http://") || product.imageUrl.startsWith("https://")) {
        return product.imageUrl;
      }
      if (product.imageUrl.startsWith("/")) {
        return `http://localhost:5062${product.imageUrl}`;
      }
      return `http://localhost:5062/${product.imageUrl}`;
    }
    return "assets/images/placeholder.png";
  }
  loadReviews() {
    this.reviewServ.getProductReviews(this.productId).subscribe((res) => {
      this.reviews.set(res);
    });
  }
  checkReviewStatus() {
    if (this.isLoggedIn()) {
      this.reviewServ.getReviewStatus(this.productId).subscribe((res) => {
        this.reviewStatus.set(res);
      });
    }
  }
  submitReview() {
    if (this.newReview().rating < 1 || this.newReview().rating > 5) {
      alert("Please select a rating between 1 and 5");
      return;
    }
    if (!this.newReview().comment.trim()) {
      alert("Please enter a comment");
      return;
    }
    this.isSubmittingReview.set(true);
    this.reviewServ.addReview({
      productId: this.productId,
      rating: this.newReview().rating,
      comment: this.newReview().comment
    }).subscribe((res) => {
      this.isSubmittingReview.set(false);
      if (res) {
        this.loadReviews();
        this.checkReviewStatus();
        this.newReview.set({ rating: 5, comment: "" });
        alert("Review submitted successfully!");
      }
    });
  }
  setRating(rating) {
    this.newReview.update((r) => __spreadProps(__spreadValues({}, r), { rating }));
  }
  getStars(rating) {
    return Array(5).fill(0).map((_, i) => i + 1);
  }
  static \u0275fac = function SingleProduct_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SingleProduct)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _SingleProduct, selectors: [["app-single-product"]], decls: 79, vars: 21, consts: [["inputQuantity", ""], [1, "product-details-page", "bg-gradient-to-br", "from-[var(--bg-primary)]", "to-[var(--bg-secondary)]", "min-h-screen", "pb-16", "transition-all", "duration-500", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "max-w-7xl", "mx-auto", "p-4", "md:p-6", "lg:p-10"], [1, "back-btn", "flex", "gap-2", "items-center", "mb-6", "cursor-pointer", "text-[var(--text-secondary)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "group", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click"], [1, "fa-solid", "fa-angles-left", "transform", "group-hover:-translate-x-1", "transition-transform", "duration-300"], [1, "font-medium"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-6", "md:gap-8", "lg:gap-12", "items-start"], [1, "space-y-4"], [1, "rounded-2xl", "overflow-hidden", "bg-[var(--bg-card)]", "p-4", "md:p-6", "shadow-xl", "border-2", "border-[var(--border-color)]", "transition-all", "duration-400", "hover:shadow-2xl", 2, "transition-timing-function", "var(--ease-smooth)", "box-shadow", "0 10px 30px var(--shadow-md)"], [1, "relative", "bg-gradient-to-br", "from-[var(--secondary)]", "to-[var(--background)]", "rounded-xl", "shadow-lg", "overflow-hidden", "group"], [1, "absolute", "left-4", "top-4", "z-10", "inline-flex", "items-center", "px-4", "py-2", "rounded-full", "text-sm", "font-bold", "bg-[var(--accent)]", "text-white", "shadow-2xl", "border-2", "border-white", "animate-pulse"], [1, "w-full", "h-auto", "object-cover", "transition-transform", "duration-500", "group-hover:scale-110", 2, "transition-timing-function", "var(--ease-smooth)", 3, "error", "src", "alt"], [1, "bg-[var(--bg-card)]", "rounded-2xl", "shadow-xl", "lg:p-8", "flex", "justify-between", "flex-col", "p-6", "border-2", "border-[var(--border-color)]", "transition-all", "duration-400", "hover:shadow-2xl", 2, "transition-timing-function", "var(--ease-smooth)", "box-shadow", "0 10px 30px var(--shadow-md)"], [1, "top"], [1, "text-2xl", "md:text-3xl", "lg:text-4xl", "font-bold", "leading-tight", "text-[var(--text-primary)]", "mb-4"], [1, "mt-6", "flex", "items-end", "gap-4", "flex-wrap"], [1, "flex-1"], [1, "text-3xl", "md:text-4xl", "lg:text-5xl", "font-bold", "text-[var(--text-primary)]", 2, "text-shadow", "0 2px 4px var(--shadow-sm)"], [1, "ml-auto"], [1, "w-12", "h-12", "rounded-full", "border-2", "border-[var(--border-color)]", "bg-[var(--bg-primary)]", "flex", "items-center", "justify-center", "transition-all", "duration-400", "hover:bg-[var(--accent)]", "hover:border-[var(--accent)]", "hover:scale-110", 2, "transition-timing-function", "var(--ease-bounce)", 3, "click"], [1, "fa-heart", "text-xl", 3, "ngClass"], [1, "mt-6", "border-2", "border-[var(--border-color)]", "rounded-xl", "p-4", "md:p-5", "bg-[var(--bg-primary)]", "flex", "items-center", "gap-4", "transition-all", "duration-300", "hover:border-[var(--accent)]", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "font-semibold", "text-[var(--text-primary)]", "flex", "items-center", "gap-2"], [1, "fas", "fa-truck", "text-[var(--accent)]"], [1, "text-xs", "text-[var(--text-muted)]", "mt-1"], [1, "text-sm", "font-bold", "text-[var(--accent)]", "bg-[var(--accent)]/10", "px-4", "py-2", "rounded-lg", "border-2", "border-[var(--accent)]/30"], [1, "text-sm", "font-bold", "text-red-500", "bg-red-50", "dark:bg-red-900/20", "px-4", "py-2", "rounded-lg", "border-2", "border-red-300", "dark:border-red-700"], [1, "mt-6"], ["for", "qty", 1, "block", "text-sm", "font-semibold", "text-[var(--text-primary)]", "mb-3"], [1, "flex", "items-center", "gap-4", "flex-wrap"], [1, "flex", "items-center", "rounded-xl", "border-2", "border-[var(--border-color)]", "overflow-hidden", "bg-[var(--bg-primary)]"], ["id", "dec", 1, "px-4", "py-2", "text-xl", "text-[var(--text-primary)]", "hover:bg-[var(--bg-secondary)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click"], ["id", "qty", "type", "number", "min", "1", "aria-label", "Quantity", "readonly", "", 1, "w-20", "text-center", "outline-none", "p-2", "bg-[var(--bg-primary)]", "text-[var(--text-primary)]", "border-x-2", "border-[var(--border-color)]", 3, "value", "max"], ["id", "inc", 1, "px-4", "py-2", "text-xl", "text-[var(--text-primary)]", "hover:bg-[var(--bg-secondary)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click"], ["id", "addToCart", 1, "flex-1", "lg:flex-none", "bg-[var(--accent)]", "hover:bg-[var(--accent)]/90", "text-white", "font-bold", "rounded-xl", "px-8", "py-3", "shadow-lg", "hover:shadow-xl", "transition-all", "duration-400", "transform", "hover:scale-105", "disabled:opacity-50", "disabled:cursor-not-allowed", "disabled:hover:scale-100", 2, "transition-timing-function", "var(--ease-bounce)", 3, "click", "disabled"], [1, "fas", "fa-cart-plus", "mr-2"], [1, "bg-[var(--bg-primary)]", "rounded-xl", "p-5", "md:p-6", "shadow-lg", "w-full", "block", "mt-6", "border-2", "border-[var(--border-color)]", "transition-all", "duration-300", "hover:shadow-xl", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "text-lg", "font-bold", "text-[var(--text-primary)]", "mb-3", "flex", "items-center", "gap-2"], [1, "fas", "fa-info-circle", "text-[var(--accent)]"], [1, "text-sm", "md:text-base", "text-[var(--text-secondary)]", "leading-relaxed"], [1, "mt-12", "bg-[var(--bg-primary)]", "rounded-2xl", "p-6", "md:p-8", "shadow-lg", "border-2", "border-[var(--border-color)]"], [1, "flex", "flex-col", "md:flex-row", "md:items-center", "justify-between", "gap-4", "mb-8"], [1, "text-2xl", "md:text-3xl", "font-extrabold", "text-[var(--text-primary)]", "flex", "items-center", "gap-3"], [1, "fa-solid", "fa-star", "text-[var(--star-color,", "#ffc107)]"], [1, "flex", "items-center", "gap-2", "mt-2"], [1, "flex", "text-[var(--star-color,", "#ffc107)]"], [1, "fa-solid", "fa-star"], [1, "text-[var(--text-secondary)]", "font-medium"], [1, "grid", "lg:grid-cols-3", "gap-8"], [1, "lg:col-span-1", "border-b", "lg:border-b-0", "lg:border-r", "border-[var(--border-color)]", "pb-8", "lg:pb-0", "lg:pr-8"], [1, "text-xl", "font-bold", "text-[var(--text-primary)]", "mb-4"], [1, "bg-[var(--bg-secondary)]", "rounded-xl", "p-5", "text-center"], [1, "bg-[var(--bg-secondary)]", "rounded-xl", "p-5", "text-center", "border-l-4", "border-[var(--accent)]"], [1, "lg:col-span-2", "space-y-6"], [1, "text-center", "py-12", "text-[var(--text-secondary)]"], [1, "container", "px-3", "mx-auto", "flex", "flex-col", "mt-12", "md:mt-16"], [1, "border-t-2", "border-[var(--border-color)]", "pt-8"], [1, "grid", "gap-5", "md:gap-6", "grid-cols-2", "sm:grid-cols-3", "lg:grid-cols-4"], [1, "w-full", 3, "productdata"], [1, "text-3xl", "md:text-4xl", "lg:text-5xl", "font-bold", "text-[var(--accent)]", "mb-2", 2, "text-shadow", "0 2px 4px var(--shadow-sm)"], [1, "text-base", "text-[var(--text-muted)]", "line-through", "mb-1"], [1, "text-sm", "text-[var(--accent)]", "font-semibold", "bg-[var(--accent)]/10", "px-3", "py-1", "rounded-lg", "inline-block"], [1, "fas", "fa-tag", "mr-1"], [1, "fas", "fa-check-circle", "mr-1"], [1, "fas", "fa-times-circle", "mr-1"], [1, "text-xs", "text-[var(--text-muted)]", "font-normal"], [1, "text-[var(--text-secondary)]", "mb-4"], ["href", "/login", 1, "inline-block", "bg-[var(--accent)]", "text-white", "px-6", "py-2", "rounded-lg", "font-bold", "hover:opacity-90", "transition-all"], [1, "space-y-4", 3, "submit"], [1, "block", "text-sm", "font-bold", "text-[var(--text-secondary)]", "mb-2"], [1, "flex", "gap-2", "text-2xl"], ["type", "button", 1, "hover:scale-110", "transition-transform"], ["name", "comment", "rows", "4", "placeholder", "Share your experience with this product...", "required", "", 1, "w-full", "bg-[var(--bg-secondary)]", "border-2", "border-[var(--border-color)]", "rounded-xl", "p-3", "text-[var(--text-primary)]", "outline-none", "focus:border-[var(--accent)]", "transition-all", "resize-none", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "w-full", "bg-[var(--accent)]", "text-white", "font-bold", "py-3", "rounded-xl", "shadow-lg", "hover:shadow-xl", "hover:opacity-90", "transition-all", "transform", "active:scale-95", "disabled:opacity-50", 3, "disabled"], ["type", "button", 1, "hover:scale-110", "transition-transform", 3, "click"], [1, "fas", "fa-spinner", "fa-spin", "mr-2"], [1, "fa-solid", "fa-comments", "text-5xl", "mb-4", "opacity-20"], [1, "text-lg"], [1, "bg-[var(--bg-secondary)]/50", "rounded-2xl", "p-5", "border", "border-[var(--border-color)]", "transition-all", "hover:shadow-md"], [1, "flex", "items-start", "justify-between", "mb-3"], [1, "flex", "items-center", "gap-3"], [1, "w-10", "h-10", "rounded-full", "bg-[var(--accent)]", "text-white", "flex", "items-center", "justify-center", "font-bold"], [1, "flex", "items-center", "gap-2"], [1, "font-bold", "text-[var(--text-primary)]"], [1, "bg-green-100", "text-green-700", "text-[10px]", "uppercase", "font-extrabold", "px-2", "py-0.5", "rounded-full", "flex", "items-center", "gap-1"], [1, "flex", "text-[var(--star-color,", "#ffc107)]", "text-sm"], [3, "class"], [1, "text-xs", "text-[var(--text-secondary)]", "font-medium", "bg-[var(--bg-primary)]", "px-2", "py-1", "rounded-lg"], [1, "text-[var(--text-secondary)]", "leading-relaxed", "pl-1"], [1, "fa-solid", "fa-circle-check"], [1, "flex", "justify-start", "items-center", "gap-2", "mb-8"], [1, "fa-solid", "fa-heart-circle-plus", "text-2xl", "md:text-3xl", "font-extrabold", "text-[var(--accent)]"], [1, "text-2xl", "md:text-3xl", "lg:text-4xl", "font-extrabold", "leading-tight", "text-[var(--text-primary)]"]], template: function SingleProduct_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = i02.\u0275\u0275getCurrentView();
      i02.\u0275\u0275elementStart(0, "div", 1)(1, "main", 2)(2, "button", 3);
      i02.\u0275\u0275listener("click", function SingleProduct_Template_button_click_2_listener() {
        i02.\u0275\u0275restoreView(_r1);
        return i02.\u0275\u0275resetView(ctx.goBack());
      });
      i02.\u0275\u0275element(3, "i", 4);
      i02.\u0275\u0275elementStart(4, "p", 5);
      i02.\u0275\u0275text(5, "Back to Products");
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275elementStart(6, "section", 6)(7, "div", 7)(8, "div", 8)(9, "div", 9);
      i02.\u0275\u0275conditionalCreate(10, SingleProduct_Conditional_10_Template, 2, 1, "span", 10);
      i02.\u0275\u0275elementStart(11, "img", 11);
      i02.\u0275\u0275listener("error", function SingleProduct_Template_img_error_11_listener($event) {
        i02.\u0275\u0275restoreView(_r1);
        return i02.\u0275\u0275resetView($event.target.src = "assets/images/placeholder.png");
      });
      i02.\u0275\u0275elementEnd()()()();
      i02.\u0275\u0275elementStart(12, "div", 12)(13, "div", 13)(14, "h1", 14);
      i02.\u0275\u0275text(15);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(16, "div", 15)(17, "div", 16);
      i02.\u0275\u0275conditionalCreate(18, SingleProduct_Conditional_18_Template, 10, 12)(19, SingleProduct_Conditional_19_Template, 3, 4, "div", 17);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(20, "div", 18)(21, "button", 19);
      i02.\u0275\u0275listener("click", function SingleProduct_Template_button_click_21_listener() {
        i02.\u0275\u0275restoreView(_r1);
        return i02.\u0275\u0275resetView(ctx.addToFav(ctx.ProductById().id));
      });
      i02.\u0275\u0275element(22, "i", 20);
      i02.\u0275\u0275elementEnd()()()();
      i02.\u0275\u0275elementStart(23, "div", 21)(24, "div", 16)(25, "div", 22);
      i02.\u0275\u0275element(26, "i", 23);
      i02.\u0275\u0275text(27, " Delivery in 10-15 mins ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(28, "div", 24);
      i02.\u0275\u0275text(29, "Shipment of 1 item");
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275conditionalCreate(30, SingleProduct_Conditional_30_Template, 3, 0, "div", 25)(31, SingleProduct_Conditional_31_Template, 3, 0, "div", 26);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(32, "div", 27);
      i02.\u0275\u0275conditionalCreate(33, SingleProduct_Conditional_33_Template, 4, 1, "label", 28);
      i02.\u0275\u0275elementStart(34, "div", 29)(35, "div", 30)(36, "button", 31);
      i02.\u0275\u0275listener("click", function SingleProduct_Template_button_click_36_listener() {
        i02.\u0275\u0275restoreView(_r1);
        const inputQuantity_r3 = i02.\u0275\u0275reference(39);
        return i02.\u0275\u0275resetView(ctx.decQuantity(inputQuantity_r3.value));
      });
      i02.\u0275\u0275text(37, " \u2212 ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275element(38, "input", 32, 0);
      i02.\u0275\u0275elementStart(40, "button", 33);
      i02.\u0275\u0275listener("click", function SingleProduct_Template_button_click_40_listener() {
        i02.\u0275\u0275restoreView(_r1);
        const inputQuantity_r3 = i02.\u0275\u0275reference(39);
        return i02.\u0275\u0275resetView(ctx.incQuantity(inputQuantity_r3.value));
      });
      i02.\u0275\u0275text(41, " + ");
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275elementStart(42, "button", 34);
      i02.\u0275\u0275listener("click", function SingleProduct_Template_button_click_42_listener() {
        let tmp_2_0;
        i02.\u0275\u0275restoreView(_r1);
        const inputQuantity_r3 = i02.\u0275\u0275reference(39);
        return i02.\u0275\u0275resetView(ctx.addTocart((tmp_2_0 = ctx.ProductById()) == null ? null : tmp_2_0.id, inputQuantity_r3.value));
      });
      i02.\u0275\u0275element(43, "i", 35);
      i02.\u0275\u0275text(44, "Add to Cart ");
      i02.\u0275\u0275elementEnd()()();
      i02.\u0275\u0275elementStart(45, "div", 36)(46, "h3", 37);
      i02.\u0275\u0275element(47, "i", 38);
      i02.\u0275\u0275text(48, " Product Description ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(49, "p", 39);
      i02.\u0275\u0275text(50);
      i02.\u0275\u0275elementEnd()()()();
      i02.\u0275\u0275elementStart(51, "section", 40)(52, "div", 41)(53, "div")(54, "h2", 42);
      i02.\u0275\u0275element(55, "i", 43);
      i02.\u0275\u0275text(56, " Customer Reviews ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(57, "div", 44)(58, "div", 45);
      i02.\u0275\u0275repeaterCreate(59, SingleProduct_For_60_Template, 1, 0, "i", 46, i02.\u0275\u0275repeaterTrackByIdentity);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(61, "span", 47);
      i02.\u0275\u0275text(62);
      i02.\u0275\u0275pipe(63, "number");
      i02.\u0275\u0275elementEnd()()()();
      i02.\u0275\u0275elementStart(64, "div", 48)(65, "div", 49)(66, "h3", 50);
      i02.\u0275\u0275text(67, "Leave a Review");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275conditionalCreate(68, SingleProduct_Conditional_68_Template, 5, 0, "div", 51)(69, SingleProduct_Conditional_69_Template, 3, 1, "div", 52)(70, SingleProduct_Conditional_70_Template, 14, 4, "form", 7);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(71, "div", 53);
      i02.\u0275\u0275conditionalCreate(72, SingleProduct_Conditional_72_Template, 4, 0, "div", 54)(73, SingleProduct_Conditional_73_Template, 2, 0);
      i02.\u0275\u0275elementEnd()()()();
      i02.\u0275\u0275elementStart(74, "div", 55);
      i02.\u0275\u0275conditionalCreate(75, SingleProduct_Conditional_75_Template, 5, 0, "div", 56);
      i02.\u0275\u0275elementStart(76, "div", 57);
      i02.\u0275\u0275repeaterCreate(77, SingleProduct_For_78_Template, 1, 1, "app-product-card", 58, _forTrack0);
      i02.\u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_3_0;
      let tmp_4_0;
      let tmp_8_0;
      let tmp_9_0;
      let tmp_11_0;
      let tmp_12_0;
      let tmp_13_0;
      let tmp_14_0;
      let tmp_15_0;
      i02.\u0275\u0275advance(10);
      i02.\u0275\u0275conditional(ctx.perdiscount() > 0 ? 10 : -1);
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("src", ctx.getProductImage(ctx.ProductById()), i02.\u0275\u0275sanitizeUrl)("alt", ((tmp_3_0 = ctx.ProductById()) == null ? null : tmp_3_0.name) || "Product image");
      i02.\u0275\u0275advance(4);
      i02.\u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx.ProductById()) == null ? null : tmp_4_0.name);
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275conditional(ctx.showDiscount() ? 18 : 19);
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275attribute("aria-label", ctx.isFav() ? "Remove from favorites" : "Add to favorites");
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("ngClass", ctx.isFav() ? "fa-solid text-[var(--accent)]" : "fa-regular text-[var(--text-secondary)]");
      i02.\u0275\u0275advance(8);
      i02.\u0275\u0275conditional(((tmp_8_0 = ctx.ProductById()) == null ? null : tmp_8_0.stock == null ? null : tmp_8_0.stock[0]) && ((tmp_8_0 = ctx.ProductById()) == null ? null : tmp_8_0.stock == null ? null : tmp_8_0.stock[0].quantity) > 0 ? 30 : 31);
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275conditional(((tmp_9_0 = ctx.ProductById()) == null ? null : tmp_9_0.stock == null ? null : tmp_9_0.stock[0]) ? 33 : -1);
      i02.\u0275\u0275advance(5);
      i02.\u0275\u0275property("value", ctx.quantityNum())("max", ((tmp_11_0 = ctx.ProductById()) == null ? null : tmp_11_0.stock == null ? null : tmp_11_0.stock[0] == null ? null : tmp_11_0.stock[0].quantity) || 10);
      i02.\u0275\u0275advance(4);
      i02.\u0275\u0275property("disabled", !((tmp_12_0 = ctx.ProductById()) == null ? null : tmp_12_0.stock == null ? null : tmp_12_0.stock[0]) || ((tmp_12_0 = ctx.ProductById()) == null ? null : tmp_12_0.stock == null ? null : tmp_12_0.stock[0].quantity) <= 0);
      i02.\u0275\u0275advance(8);
      i02.\u0275\u0275textInterpolate(((tmp_13_0 = ctx.ProductById()) == null ? null : tmp_13_0.description) || "No description available for this product.");
      i02.\u0275\u0275advance(9);
      i02.\u0275\u0275repeater(ctx.getStars(((tmp_14_0 = ctx.ProductById()) == null ? null : tmp_14_0.rating) || 0));
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275textInterpolate2(" (", i02.\u0275\u0275pipeBind2(63, 18, ((tmp_15_0 = ctx.ProductById()) == null ? null : tmp_15_0.rating) || 0, "1.1-1"), " / 5.0 based on ", ctx.reviews().length, " reviews) ");
      i02.\u0275\u0275advance(6);
      i02.\u0275\u0275conditional(!ctx.isLoggedIn() ? 68 : !ctx.reviewStatus().canReview ? 69 : 70);
      i02.\u0275\u0275advance(4);
      i02.\u0275\u0275conditional(ctx.reviews().length === 0 ? 72 : 73);
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275conditional(ctx.relatedProducts().length >= 1 ? 75 : -1);
      i02.\u0275\u0275advance(2);
      i02.\u0275\u0275repeater(ctx.relatedProducts());
    }
  }, dependencies: [CommonModule, i1.NgClass, i1.NgComponentOutlet, i1.NgForOf, i1.NgIf, i1.NgTemplateOutlet, i1.NgStyle, i1.NgSwitch, i1.NgSwitchCase, i1.NgSwitchDefault, i1.NgPlural, i1.NgPluralCase, ProductCard, FormsModule, i2.\u0275NgNoValidate, i2.NgSelectOption, i2.\u0275NgSelectMultipleOption, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.RangeValueAccessor, i2.CheckboxControlValueAccessor, i2.SelectControlValueAccessor, i2.SelectMultipleControlValueAccessor, i2.RadioControlValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinLengthValidator, i2.MaxLengthValidator, i2.PatternValidator, i2.CheckboxRequiredValidator, i2.EmailValidator, i2.MinValidator, i2.MaxValidator, i2.NgModel, i2.NgModelGroup, i2.NgForm, i1.AsyncPipe, i1.UpperCasePipe, i1.LowerCasePipe, i1.JsonPipe, i1.SlicePipe, i1.DecimalPipe, i1.PercentPipe, i1.TitleCasePipe, i1.CurrencyPipe, i1.DatePipe, i1.I18nPluralPipe, i1.I18nSelectPipe, i1.KeyValuePipe], styles: ["\n\n.product-details-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.back-btn[_ngcontent-%COMP%] {\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  transform: translateX(-5px);\n}\n.price-shadow[_ngcontent-%COMP%] {\n  text-shadow: 0 2px 4px var(--shadow-sm);\n}\n.product-image-container[_ngcontent-%COMP%] {\n  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.product-image-container[_ngcontent-%COMP%]:hover {\n  transform: scale(1.02);\n}\ninput[type=number][_ngcontent-%COMP%]::-webkit-inner-spin-button, \ninput[type=number][_ngcontent-%COMP%]::-webkit-outer-spin-button {\n  opacity: 1;\n  height: auto;\n}\n@media (max-width: 768px) {\n  .product-details-page[_ngcontent-%COMP%] {\n    padding-top: 1rem;\n  }\n}\n/*# sourceMappingURL=single-product.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(SingleProduct, [{
    type: Component,
    args: [{ selector: "app-single-product", imports: [CommonModule, ProductCard, FormsModule], template: `<div\r
  class="product-details-page bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] min-h-screen pb-16 transition-all duration-500"\r
  style="transition-timing-function: var(--ease-smooth);">\r
  <main class="max-w-7xl mx-auto p-4 md:p-6 lg:p-10">\r
    <button\r
      class="back-btn flex gap-2 items-center mb-6 cursor-pointer text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all duration-300 group"\r
      (click)="goBack()" style="transition-timing-function: var(--ease-smooth);">\r
      <i class="fa-solid fa-angles-left transform group-hover:-translate-x-1 transition-transform duration-300"></i>\r
      <p class="font-medium">Back to Products</p>\r
    </button>\r
\r
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start">\r
      <!-- Product Image -->\r
      <div class="space-y-4">\r
        <div\r
          class="rounded-2xl overflow-hidden bg-[var(--bg-card)] p-4 md:p-6 shadow-xl border-2 border-[var(--border-color)] transition-all duration-400 hover:shadow-2xl"\r
          style="transition-timing-function: var(--ease-smooth); box-shadow: 0 10px 30px var(--shadow-md);">\r
          <div\r
            class="relative bg-gradient-to-br from-[var(--secondary)] to-[var(--background)] rounded-xl shadow-lg overflow-hidden group">\r
            @if(perdiscount() > 0 ) {\r
            <span\r
              class="absolute left-4 top-4 z-10 inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-[var(--accent)] text-white shadow-2xl border-2 border-white animate-pulse">\r
              {{perdiscount()}}% OFF\r
            </span>\r
            }\r
\r
            <img [src]="getProductImage(ProductById())" [alt]="ProductById()?.name || 'Product image'"\r
              class="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"\r
              style="transition-timing-function: var(--ease-smooth);"\r
              (error)="$event.target.src='assets/images/placeholder.png'" />\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Product Info -->\r
      <div\r
        class="bg-[var(--bg-card)] rounded-2xl shadow-xl lg:p-8 flex justify-between flex-col p-6 border-2 border-[var(--border-color)] transition-all duration-400 hover:shadow-2xl"\r
        style="transition-timing-function: var(--ease-smooth); box-shadow: 0 10px 30px var(--shadow-md);">\r
        <div class="top">\r
          <h1 class="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-[var(--text-primary)] mb-4">\r
            {{ProductById()?.name}}</h1>\r
\r
          <div class="mt-6 flex items-end gap-4 flex-wrap">\r
            <div class="flex-1">\r
              @if(showDiscount()){\r
              <div class="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--accent)] mb-2"\r
                style="text-shadow: 0 2px 4px var(--shadow-sm);">\r
                {{ProductById()?.discountPrice | number:'1.0-0'}} EGP\r
              </div>\r
              <div class="text-base text-[var(--text-muted)] line-through mb-1">{{ProductById()?.price |\r
                number:'1.0-0'}} EGP</div>\r
              <div\r
                class="text-sm text-[var(--accent)] font-semibold bg-[var(--accent)]/10 px-3 py-1 rounded-lg inline-block">\r
                <i class="fas fa-tag mr-1"></i>You save {{discount() | number:'1.0-0'}} EGP\r
              </div>\r
              }\r
              @else {\r
              <div class="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]"\r
                style="text-shadow: 0 2px 4px var(--shadow-sm);">\r
                {{ProductById()?.price | number:'1.0-0'}} EGP\r
              </div>\r
              }\r
            </div>\r
\r
            <div class="ml-auto">\r
              <button (click)="addToFav(ProductById()!.id)"\r
                class="w-12 h-12 rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center justify-center transition-all duration-400 hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:scale-110"\r
                style="transition-timing-function: var(--ease-bounce);"\r
                [attr.aria-label]="isFav() ? 'Remove from favorites' : 'Add to favorites'">\r
                <i class="fa-heart text-xl"\r
                  [ngClass]="isFav() ? 'fa-solid text-[var(--accent)]' : 'fa-regular text-[var(--text-secondary)]'"></i>\r
              </button>\r
            </div>\r
          </div>\r
        </div>\r
        <!-- Stock & Delivery Info -->\r
        <div\r
          class="mt-6 border-2 border-[var(--border-color)] rounded-xl p-4 md:p-5 bg-[var(--bg-primary)] flex items-center gap-4 transition-all duration-300 hover:border-[var(--accent)]"\r
          style="transition-timing-function: var(--ease-smooth);">\r
          <div class="flex-1">\r
            <div class="font-semibold text-[var(--text-primary)] flex items-center gap-2">\r
              <i class="fas fa-truck text-[var(--accent)]"></i>\r
              Delivery in 10-15 mins\r
            </div>\r
            <div class="text-xs text-[var(--text-muted)] mt-1">Shipment of 1 item</div>\r
          </div>\r
\r
          @if(ProductById()?.stock?.[0] && ProductById()?.stock?.[0]!.quantity >0){\r
          <div\r
            class="text-sm font-bold text-[var(--accent)] bg-[var(--accent)]/10 px-4 py-2 rounded-lg border-2 border-[var(--accent)]/30">\r
            <i class="fas fa-check-circle mr-1"></i>In Stock\r
          </div>\r
          }\r
          @else{\r
          <div\r
            class="text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg border-2 border-red-300 dark:border-red-700">\r
            <i class="fas fa-times-circle mr-1"></i>Out of Stock\r
          </div>\r
          }\r
        </div>\r
        <!-- Quantity & Add to Cart -->\r
        <div class="mt-6">\r
          @if(ProductById()?.stock?.[0]){\r
          <label for="qty" class="block text-sm font-semibold text-[var(--text-primary)] mb-3">\r
            Quantity\r
            <span class="text-xs text-[var(--text-muted)] font-normal">\r
              (Available: {{ProductById()?.stock?.[0]?.quantity}})\r
            </span>\r
          </label>\r
          }\r
          <div class="flex items-center gap-4 flex-wrap">\r
            <div\r
              class="flex items-center rounded-xl border-2 border-[var(--border-color)] overflow-hidden bg-[var(--bg-primary)]">\r
              <button id="dec"\r
                class="px-4 py-2 text-xl text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] transition-all duration-300"\r
                (click)="decQuantity(inputQuantity.value)" style="transition-timing-function: var(--ease-smooth);">\r
                \u2212\r
              </button>\r
              <input id="qty" type="number" [value]="quantityNum()" min="1"\r
                [max]="ProductById()?.stock?.[0]?.quantity || 10"\r
                class="w-20 text-center outline-none p-2 bg-[var(--bg-primary)] text-[var(--text-primary)] border-x-2 border-[var(--border-color)]"\r
                aria-label="Quantity" #inputQuantity readonly />\r
              <button id="inc"\r
                class="px-4 py-2 text-xl text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] transition-all duration-300"\r
                (click)="incQuantity(inputQuantity.value)" style="transition-timing-function: var(--ease-smooth);">\r
                +\r
              </button>\r
            </div>\r
            <button id="addToCart"\r
              class="flex-1 lg:flex-none bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white font-bold rounded-xl px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-400 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"\r
              (click)="addTocart(ProductById()?.id!, inputQuantity.value)"\r
              [disabled]="!ProductById()?.stock?.[0] || ProductById()?.stock?.[0]!.quantity <=0"\r
              style="transition-timing-function: var(--ease-bounce);">\r
              <i class="fas fa-cart-plus mr-2"></i>Add to Cart\r
            </button>\r
          </div>\r
        </div>\r
        <!-- Product Description -->\r
        <div\r
          class="bg-[var(--bg-primary)] rounded-xl p-5 md:p-6 shadow-lg w-full block mt-6 border-2 border-[var(--border-color)] transition-all duration-300 hover:shadow-xl"\r
          style="transition-timing-function: var(--ease-smooth);">\r
          <h3 class="text-lg font-bold text-[var(--text-primary)] mb-3 flex items-center gap-2">\r
            <i class="fas fa-info-circle text-[var(--accent)]"></i>\r
            Product Description\r
          </h3>\r
          <p class="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">{{ProductById()?.description ||\r
            'No description available for this product.'}}</p>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- Reviews Section -->\r
    <section\r
      class="mt-12 bg-[var(--bg-primary)] rounded-2xl p-6 md:p-8 shadow-lg border-2 border-[var(--border-color)]">\r
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">\r
        <div>\r
          <h2 class="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] flex items-center gap-3">\r
            <i class="fa-solid fa-star text-[var(--star-color, #ffc107)]"></i>\r
            Customer Reviews\r
          </h2>\r
          <div class="flex items-center gap-2 mt-2">\r
            <div class="flex text-[var(--star-color, #ffc107)]">\r
              @for (star of getStars(ProductById()?.rating || 0); track star) {\r
              <i class="fa-solid fa-star"></i>\r
              }\r
            </div>\r
            <span class="text-[var(--text-secondary)] font-medium">\r
              ({{ ProductById()?.rating || 0 | number:'1.1-1' }} / 5.0 based on {{ reviews().length }} reviews)\r
            </span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="grid lg:grid-cols-3 gap-8">\r
        <!-- Review Form -->\r
        <div class="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-[var(--border-color)] pb-8 lg:pb-0 lg:pr-8">\r
          <h3 class="text-xl font-bold text-[var(--text-primary)] mb-4">Leave a Review</h3>\r
\r
          @if (!isLoggedIn()) {\r
          <div class="bg-[var(--bg-secondary)] rounded-xl p-5 text-center">\r
            <p class="text-[var(--text-secondary)] mb-4">Only verified buyers can review this product.</p>\r
            <a href="/login"\r
              class="inline-block bg-[var(--accent)] text-white px-6 py-2 rounded-lg font-bold hover:opacity-90 transition-all">Login\r
              to Review</a>\r
          </div>\r
          } @else if (!reviewStatus().canReview) {\r
          <div class="bg-[var(--bg-secondary)] rounded-xl p-5 text-center border-l-4 border-[var(--accent)]">\r
            <p class="text-[var(--text-secondary)] font-medium">{{ reviewStatus().message }}</p>\r
          </div>\r
          } @else {\r
          <form (submit)="submitReview()" class="space-y-4">\r
            <div>\r
              <label class="block text-sm font-bold text-[var(--text-secondary)] mb-2">Your Rating</label>\r
              <div class="flex gap-2 text-2xl">\r
                @for (star of [1,2,3,4,5]; track star) {\r
                <button type="button" (click)="setRating(star)" class="hover:scale-110 transition-transform">\r
                  <i\r
                    [class]="star <= newReview().rating ? 'fa-solid fa-star text-[var(--star-color, #ffc107)]' : 'fa-regular fa-star text-gray-300'"></i>\r
                </button>\r
                }\r
              </div>\r
            </div>\r
\r
            <div>\r
              <label class="block text-sm font-bold text-[var(--text-secondary)] mb-2">Comment</label>\r
              <textarea [(ngModel)]="newReview().comment" name="comment" rows="4"\r
                placeholder="Share your experience with this product..."\r
                class="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] rounded-xl p-3 text-[var(--text-primary)] outline-none focus:border-[var(--accent)] transition-all resize-none"\r
                required></textarea>\r
            </div>\r
\r
            <button type="submit" [disabled]="isSubmittingReview()"\r
              class="w-full bg-[var(--accent)] text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transition-all transform active:scale-95 disabled:opacity-50">\r
              @if (isSubmittingReview()) {\r
              <i class="fas fa-spinner fa-spin mr-2"></i>Submitting...\r
              } @else {\r
              Submit Review\r
              }\r
            </button>\r
          </form>\r
          }\r
        </div>\r
\r
        <!-- Reviews List -->\r
        <div class="lg:col-span-2 space-y-6">\r
          @if (reviews().length === 0) {\r
          <div class="text-center py-12 text-[var(--text-secondary)]">\r
            <i class="fa-solid fa-comments text-5xl mb-4 opacity-20"></i>\r
            <p class="text-lg">No reviews yet. Be the first to share your thoughts!</p>\r
          </div>\r
          } @else {\r
          @for (review of reviews(); track review.id) {\r
          <div\r
            class="bg-[var(--bg-secondary)]/50 rounded-2xl p-5 border border-[var(--border-color)] transition-all hover:shadow-md">\r
            <div class="flex items-start justify-between mb-3">\r
              <div class="flex items-center gap-3">\r
                <div\r
                  class="w-10 h-10 rounded-full bg-[var(--accent)] text-white flex items-center justify-center font-bold">\r
                  {{ review.userName.charAt(0).toUpperCase() }}\r
                </div>\r
                <div>\r
                  <div class="flex items-center gap-2">\r
                    <span class="font-bold text-[var(--text-primary)]">{{ review.userName }}</span>\r
                    @if (review.isVerifiedPurchase) {\r
                    <span\r
                      class="bg-green-100 text-green-700 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">\r
                      <i class="fa-solid fa-circle-check"></i>\r
                      Verified Purchase\r
                    </span>\r
                    }\r
                  </div>\r
                  <div class="flex text-[var(--star-color, #ffc107)] text-sm">\r
                    @for (star of [1,2,3,4,5]; track star) {\r
                    <i [class]="star <= review.rating ? 'fa-solid fa-star' : 'fa-regular fa-star opacity-30'"></i>\r
                    }\r
                  </div>\r
                </div>\r
              </div>\r
              <span\r
                class="text-xs text-[var(--text-secondary)] font-medium bg-[var(--bg-primary)] px-2 py-1 rounded-lg">\r
                {{ review.createdAt | date:'MMM dd, yyyy' }}\r
              </span>\r
            </div>\r
            <p class="text-[var(--text-secondary)] leading-relaxed pl-1">\r
              "{{ review.comment }}"\r
            </p>\r
          </div>\r
          }\r
          }\r
        </div>\r
      </div>\r
    </section>\r
  </main>\r
  <!-- Related Products Section -->\r
  <div class="container px-3 mx-auto flex flex-col mt-12 md:mt-16">\r
    @if(relatedProducts().length >= 1){\r
    <div class="border-t-2 border-[var(--border-color)] pt-8">\r
      <div class="flex justify-start items-center gap-2 mb-8">\r
        <i class="fa-solid fa-heart-circle-plus text-2xl md:text-3xl font-extrabold text-[var(--accent)]"></i>\r
        <h2 class="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-[var(--text-primary)]">Related\r
          Products</h2>\r
      </div>\r
    </div>\r
    }\r
    <div class="grid gap-5 md:gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">\r
      @for (item of relatedProducts(); track item.id ) {\r
      <app-product-card [productdata]="item" class="w-full" />\r
      }\r
    </div>\r
  </div>\r
</div>`, styles: ["/* src/app/components/pages/single-product/single-product.css */\n.product-details-page {\n  min-height: 100vh;\n}\n.back-btn {\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.back-btn:hover {\n  transform: translateX(-5px);\n}\n.price-shadow {\n  text-shadow: 0 2px 4px var(--shadow-sm);\n}\n.product-image-container {\n  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.product-image-container:hover {\n  transform: scale(1.02);\n}\ninput[type=number]::-webkit-inner-spin-button,\ninput[type=number]::-webkit-outer-spin-button {\n  opacity: 1;\n  height: auto;\n}\n@media (max-width: 768px) {\n  .product-details-page {\n    padding-top: 1rem;\n  }\n}\n/*# sourceMappingURL=single-product.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(SingleProduct, { className: "SingleProduct", filePath: "src/app/components/pages/single-product/single-product.ts", lineNumber: 20 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fsingle-product%2Fsingle-product.ts%40SingleProduct";
  function SingleProduct_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i02.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i02.\u0275\u0275replaceMetadata(SingleProduct, m.default, [i02, i1, i2], [CommonModule, ProductCard, FormsModule, Component], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && SingleProduct_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && SingleProduct_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/home.ts
import { Component as Component8, inject as inject7, signal as signal6 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { RouterLink as RouterLink3 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";

// src/app/components/pages/home/hero-banner/hero-banner.ts
import { Component as Component2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { RouterLink } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import * as i03 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var HeroBanner = class _HeroBanner {
  static \u0275fac = function HeroBanner_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroBanner)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _HeroBanner, selectors: [["app-hero-banner"]], decls: 36, vars: 1, consts: [[1, "bg-gradient-to-br", "from-[var(--secondary)]", "via-[var(--background)]", "to-[var(--secondary)]", "dark:from-[var(--primary)]", "dark:via-[var(--neutral)]", "dark:to-[var(--primary)]", "py-12", "md:py-16", "lg:py-20", "text-white", "relative", "overflow-hidden", "transition-all", "duration-500", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "container", "mx-auto", "px-4"], [1, "flex", "flex-col", "lg:flex-row", "items-center", "justify-between", "gap-8", "max-w-6xl", "mx-auto"], [1, "lg:w-1/2", "space-y-6"], [1, "inline-flex", "items-center", "gap-2", "bg-white/20", "backdrop-blur-sm", "border", "border-white/30", "rounded-full", "px-4", "py-2", "shadow-lg"], [1, "fas", "fa-truck", "text-[var(--highlight)]"], [1, "text-sm", "font-semibold"], [1, "space-y-4"], [1, "text-3xl", "md:text-4xl", "lg:text-5xl", "font-bold", "leading-tight"], [1, "text-[var(--highlight)]"], [1, "text-lg", "text-white/90", "leading-relaxed"], [1, "font-medium"], [1, "flex", "flex-col", "sm:flex-row", "gap-4", "pt-4"], ["routerLink", "/products", 1, "bg-[var(--primary)]", "text-white", "hover:bg-[var(--accent)]", "hover:shadow-xl", "px-8", "py-3", "rounded-lg", "font-semibold", "shadow-lg", "transform", "hover:scale-105", 2, "transition", "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)"], [1, "fas", "fa-shopping-bag", "mr-2"], [1, "border-2", "border-white", "text-white", "hover:bg-white", "hover:text-[var(--primary)]", "px-8", "py-3", "rounded-lg", "font-semibold", "transform", "hover:scale-105", "shadow-md", 2, "transition", "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)", 3, "routerLink"], [1, "fas", "fa-arrow-right", "ml-2"], [1, "lg:w-1/2", "flex", "justify-center"], [1, "bg-white/10", "backdrop-blur-md", "rounded-2xl", "p-8", "md:p-12", "border-2", "border-white/30", "shadow-2xl", "transform", "hover:scale-105", "transition-all", "duration-300"], [1, "flex", "flex-col", "items-center", "justify-center", "space-y-4"], [1, "bg-[var(--accent)]/20", "rounded-full", "p-6", "border-2", "border-[var(--highlight)]/50"], [1, "fas", "fa-heartbeat", "text-5xl", "md:text-6xl", "text-[var(--highlight)]"], [1, "text-center"], [1, "text-xl", "md:text-2xl", "font-semibold"], [1, "text-white/90", "text-sm", "md:text-base", "mt-2"]], template: function HeroBanner_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
      i03.\u0275\u0275element(5, "i", 5);
      i03.\u0275\u0275elementStart(6, "span", 6);
      i03.\u0275\u0275text(7, "Free Delivery on Orders Over 200 EGP");
      i03.\u0275\u0275elementEnd()();
      i03.\u0275\u0275elementStart(8, "div", 7)(9, "h1", 8);
      i03.\u0275\u0275text(10, " Get Your Medicines");
      i03.\u0275\u0275element(11, "br");
      i03.\u0275\u0275elementStart(12, "span", 9);
      i03.\u0275\u0275text(13, "Delivered to Your Doorstep");
      i03.\u0275\u0275elementEnd()();
      i03.\u0275\u0275elementStart(14, "p", 10);
      i03.\u0275\u0275text(15, " Your trusted pharmacy partner for all healthcare needs.");
      i03.\u0275\u0275element(16, "br");
      i03.\u0275\u0275elementStart(17, "span", 11);
      i03.\u0275\u0275text(18, "Fast, reliable, and convenient.");
      i03.\u0275\u0275elementEnd()()();
      i03.\u0275\u0275elementStart(19, "div", 12)(20, "button", 13);
      i03.\u0275\u0275element(21, "i", 14);
      i03.\u0275\u0275text(22, "Start Shopping ");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(23, "button", 15);
      i03.\u0275\u0275text(24, " Learn More ");
      i03.\u0275\u0275element(25, "i", 16);
      i03.\u0275\u0275elementEnd()()();
      i03.\u0275\u0275elementStart(26, "div", 17)(27, "div", 18)(28, "div", 19)(29, "div", 20);
      i03.\u0275\u0275element(30, "i", 21);
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(31, "div", 22)(32, "p", 23);
      i03.\u0275\u0275text(33, "Healthcare Products");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(34, "p", 24);
      i03.\u0275\u0275text(35, "Medicines \u2022 Vitamins \u2022 Supplements");
      i03.\u0275\u0275elementEnd()()()()()()()();
    }
    if (rf & 2) {
      i03.\u0275\u0275advance(23);
      i03.\u0275\u0275property("routerLink", "/about");
    }
  }, dependencies: [RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(HeroBanner, [{
    type: Component2,
    args: [{ selector: "app-hero-banner", imports: [RouterLink], template: `<section class="bg-gradient-to-br from-[var(--secondary)] via-[var(--background)] to-[var(--secondary)] dark:from-[var(--primary)] dark:via-[var(--neutral)] dark:to-[var(--primary)] py-12 md:py-16 lg:py-20 text-white relative overflow-hidden transition-all duration-500" style="transition-timing-function: var(--ease-smooth);">\r
  <div class="container mx-auto px-4">\r
    <div class="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">\r
      \r
      <div class="lg:w-1/2 space-y-6">\r
        <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 shadow-lg">\r
          <i class="fas fa-truck text-[var(--highlight)]"></i>\r
          <span class="text-sm font-semibold">Free Delivery on Orders Over 200 EGP</span>\r
        </div>\r
        \r
        <div class="space-y-4">\r
          <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">\r
            Get Your Medicines<br>\r
            <span class="text-[var(--highlight)]">Delivered to Your Doorstep</span>\r
          </h1>\r
          \r
          <p class="text-lg text-white/90 leading-relaxed">\r
            Your trusted pharmacy partner for all healthcare needs.<br>\r
            <span class="font-medium">Fast, reliable, and convenient.</span>\r
          </p>\r
        </div>\r
        \r
        <div class="flex flex-col sm:flex-row gap-4 pt-4 ">\r
          <button \r
            class="bg-[var(--primary)] text-white hover:bg-[var(--accent)] hover:shadow-xl px-8 py-3 rounded-lg font-semibold shadow-lg transform hover:scale-105"\r
            routerLink="/products"\r
            style="transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);">\r
            <i class="fas fa-shopping-bag mr-2"></i>Start Shopping\r
          </button>\r
          <button \r
            class="border-2 border-white text-white hover:bg-white hover:text-[var(--primary)] px-8 py-3 rounded-lg font-semibold transform hover:scale-105 shadow-md"\r
            [routerLink]="'/about'"\r
            style="transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);">\r
            Learn More <i class="fas fa-arrow-right ml-2"></i>\r
          </button>\r
        </div>\r
      </div>\r
      \r
      <div class="lg:w-1/2 flex justify-center">\r
        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border-2 border-white/30 shadow-2xl transform hover:scale-105 transition-all duration-300">\r
          <div class="flex flex-col items-center justify-center space-y-4">\r
            <div class="bg-[var(--accent)]/20 rounded-full p-6 border-2 border-[var(--highlight)]/50">\r
              <i class="fas fa-heartbeat text-5xl md:text-6xl text-[var(--highlight)]"></i>\r
            </div>\r
            <div class="text-center">\r
              <p class="text-xl md:text-2xl font-semibold">Healthcare Products</p>\r
              <p class="text-white/90 text-sm md:text-base mt-2">Medicines \u2022 Vitamins \u2022 Supplements</p>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      \r
    </div>\r
  </div>\r
</section>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(HeroBanner, { className: "HeroBanner", filePath: "src/app/components/pages/home/hero-banner/hero-banner.ts", lineNumber: 10 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Fhero-banner%2Fhero-banner.ts%40HeroBanner";
  function HeroBanner_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i03.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i03.\u0275\u0275replaceMetadata(HeroBanner, m.default, [i03], [RouterLink, Component2], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && HeroBanner_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && HeroBanner_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/feature-section/feature-section.ts
import { Component as Component3 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i04 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var FeatureSection = class _FeatureSection {
  static \u0275fac = function FeatureSection_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureSection)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _FeatureSection, selectors: [["app-feature-section"]], decls: 31, vars: 0, consts: [[1, "py-12", "md:py-16", "bg-gradient-to-br", "from-[var(--secondary)]/30", "to-[var(--bg-primary)]", "dark:from-[var(--bg-secondary)]", "dark:to-[var(--bg-primary)]", "transition-all", "duration-500", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "container", "mx-auto", "px-4"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-4", "gap-6", "md:gap-8"], [1, "bg-[var(--bg-card)]", "p-6", "md:p-8", "rounded-xl", "shadow-lg", "hover:shadow-2xl", "text-center", "border-2", "border-[var(--border-color)]", "transform", "hover:scale-110", "transition-all", "duration-400", 2, "transition-timing-function", "var(--ease-bounce)", "box-shadow", "0 8px 20px var(--shadow-md)"], [1, "w-16", "h-16", "bg-gradient-to-br", "from-[var(--accent)]", "to-[var(--highlight)]", "rounded-full", "flex", "items-center", "justify-center", "mx-auto", "mb-4", "shadow-lg", "transform", "group-hover:rotate-12", "transition-all", "duration-400", 2, "transition-timing-function", "var(--ease-elastic)"], [1, "fas", "fa-shield-alt", "text-white", "text-xl"], [1, "font-semibold", "text-[var(--text-primary)]", "mb-2", "text-lg"], [1, "text-[var(--text-secondary)]", "text-sm"], [1, "fas", "fa-shipping-fast", "text-white", "text-xl"], [1, "fas", "fa-lock", "text-white", "text-xl"], [1, "fas", "fa-headset", "text-white", "text-xl"]], template: function FeatureSection_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275domElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
      i04.\u0275\u0275domElement(5, "i", 5);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(6, "h3", 6);
      i04.\u0275\u0275text(7, "Licensed Pharmacy");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(8, "p", 7);
      i04.\u0275\u0275text(9, "MOH Certified for your safety");
      i04.\u0275\u0275domElementEnd()();
      i04.\u0275\u0275domElementStart(10, "div", 3)(11, "div", 4);
      i04.\u0275\u0275domElement(12, "i", 8);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(13, "h3", 6);
      i04.\u0275\u0275text(14, "Fast Delivery");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(15, "p", 7);
      i04.\u0275\u0275text(16, "Same day delivery available");
      i04.\u0275\u0275domElementEnd()();
      i04.\u0275\u0275domElementStart(17, "div", 3)(18, "div", 4);
      i04.\u0275\u0275domElement(19, "i", 9);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(20, "h3", 6);
      i04.\u0275\u0275text(21, "Secure Payment");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(22, "p", 7);
      i04.\u0275\u0275text(23, "100% secure checkout");
      i04.\u0275\u0275domElementEnd()();
      i04.\u0275\u0275domElementStart(24, "div", 3)(25, "div", 4);
      i04.\u0275\u0275domElement(26, "i", 10);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(27, "h3", 6);
      i04.\u0275\u0275text(28, "24/7 Support");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(29, "p", 7);
      i04.\u0275\u0275text(30, "Always here to help");
      i04.\u0275\u0275domElementEnd()()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(FeatureSection, [{
    type: Component3,
    args: [{ selector: "app-feature-section", imports: [], template: '<section class="py-12 md:py-16 bg-gradient-to-br from-[var(--secondary)]/30 to-[var(--bg-primary)] dark:from-[var(--bg-secondary)] dark:to-[var(--bg-primary)] transition-all duration-500" style="transition-timing-function: var(--ease-smooth);">\r\n  <div class="container mx-auto px-4">\r\n    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">\r\n      \r\n      <div class="bg-[var(--bg-card)] p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl text-center border-2 border-[var(--border-color)] transform hover:scale-110 transition-all duration-400" style="transition-timing-function: var(--ease-bounce); box-shadow: 0 8px 20px var(--shadow-md);">\r\n        <div class="w-16 h-16 bg-gradient-to-br from-[var(--accent)] to-[var(--highlight)] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-12 transition-all duration-400" style="transition-timing-function: var(--ease-elastic);">\r\n          <i class="fas fa-shield-alt text-white text-xl"></i>\r\n        </div>\r\n        <h3 class="font-semibold text-[var(--text-primary)] mb-2 text-lg">Licensed Pharmacy</h3>\r\n        <p class="text-[var(--text-secondary)] text-sm">MOH Certified for your safety</p>\r\n      </div>\r\n      \r\n      <div class="bg-[var(--bg-card)] p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl text-center border-2 border-[var(--border-color)] transform hover:scale-110 transition-all duration-400" style="transition-timing-function: var(--ease-bounce); box-shadow: 0 8px 20px var(--shadow-md);">\r\n        <div class="w-16 h-16 bg-gradient-to-br from-[var(--accent)] to-[var(--highlight)] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-12 transition-all duration-400" style="transition-timing-function: var(--ease-elastic);">\r\n          <i class="fas fa-shipping-fast text-white text-xl"></i>\r\n        </div>\r\n        <h3 class="font-semibold text-[var(--text-primary)] mb-2 text-lg">Fast Delivery</h3>\r\n        <p class="text-[var(--text-secondary)] text-sm">Same day delivery available</p>\r\n      </div>\r\n      \r\n      <div class="bg-[var(--bg-card)] p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl text-center border-2 border-[var(--border-color)] transform hover:scale-110 transition-all duration-400" style="transition-timing-function: var(--ease-bounce); box-shadow: 0 8px 20px var(--shadow-md);">\r\n        <div class="w-16 h-16 bg-gradient-to-br from-[var(--accent)] to-[var(--highlight)] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-12 transition-all duration-400" style="transition-timing-function: var(--ease-elastic);">\r\n          <i class="fas fa-lock text-white text-xl"></i>\r\n        </div>\r\n        <h3 class="font-semibold text-[var(--text-primary)] mb-2 text-lg">Secure Payment</h3>\r\n        <p class="text-[var(--text-secondary)] text-sm">100% secure checkout</p>\r\n      </div>\r\n      \r\n      <div class="bg-[var(--bg-card)] p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl text-center border-2 border-[var(--border-color)] transform hover:scale-110 transition-all duration-400" style="transition-timing-function: var(--ease-bounce); box-shadow: 0 8px 20px var(--shadow-md);">\r\n        <div class="w-16 h-16 bg-gradient-to-br from-[var(--accent)] to-[var(--highlight)] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-12 transition-all duration-400" style="transition-timing-function: var(--ease-elastic);">\r\n          <i class="fas fa-headset text-white text-xl"></i>\r\n        </div>\r\n        <h3 class="font-semibold text-[var(--text-primary)] mb-2 text-lg">24/7 Support</h3>\r\n        <p class="text-[var(--text-secondary)] text-sm">Always here to help</p>\r\n      </div>\r\n      \r\n    </div>\r\n  </div>\r\n</section>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(FeatureSection, { className: "FeatureSection", filePath: "src/app/components/pages/home/feature-section/feature-section.ts", lineNumber: 9 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Ffeature-section%2Ffeature-section.ts%40FeatureSection";
  function FeatureSection_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i04.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i04.\u0275\u0275replaceMetadata(FeatureSection, m.default, [i04], [Component3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && FeatureSection_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && FeatureSection_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/branches/branches.ts
import { Component as Component4, inject as inject3, signal as signal2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i05 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
function Branches_For_8_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275domElementStart(0, "option", 5);
    i05.\u0275\u0275text(1);
    i05.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const branch_r1 = ctx.$implicit;
    i05.\u0275\u0275domProperty("value", i05.\u0275\u0275interpolate(branch_r1.id));
    i05.\u0275\u0275advance();
    i05.\u0275\u0275textInterpolate(branch_r1.name);
  }
}
var Branches = class _Branches {
  homeServ = inject3(HomeServ);
  branchServ = inject3(BranchServ);
  brances = signal2([], __spreadValues({}, ngDevMode ? { debugName: "brances" } : {}));
  categories = signal2([], __spreadValues({}, ngDevMode ? { debugName: "categories" } : {}));
  getCategories = this.homeServ.getHomeData().subscribe((res) => {
    const categoriesWithImages = (res.categories || []).filter((category) => category.imageUrl && category.imageUrl.trim() !== "");
    this.categories.set(categoriesWithImages);
  });
  getBranches = this.branchServ.getBranches().subscribe((res) => {
    this.brances.set(res);
  });
  static \u0275fac = function Branches_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Branches)();
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _Branches, selectors: [["app-branches"]], decls: 9, vars: 0, consts: [[1, "container", "px-3", "mx-auto"], [1, "flex", "items-center", "justify-end"], [1, "text-nowrap"], ["id", " countries", 1, "block", "px-3", "py-3", "outline-none", "text-blue-800"], ["selected", ""], [3, "value"]], template: function Branches_Template(rf, ctx) {
    if (rf & 1) {
      i05.\u0275\u0275domElementStart(0, "div", 0)(1, "form", 1)(2, "label", 2);
      i05.\u0275\u0275text(3, "Select Branch");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275domElementStart(4, "select", 3)(5, "option", 4);
      i05.\u0275\u0275text(6, "Choose brances");
      i05.\u0275\u0275domElementEnd();
      i05.\u0275\u0275repeaterCreate(7, Branches_For_8_Template, 2, 3, "option", 5, i05.\u0275\u0275repeaterTrackByIndex);
      i05.\u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      i05.\u0275\u0275advance(7);
      i05.\u0275\u0275repeater(ctx.brances());
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(Branches, [{
    type: Component4,
    args: [{ selector: "app-branches", imports: [], template: '<div class="container px-3 mx-auto">\r\n  <form class="flex items-center justify-end ">\r\n    <label class="text-nowrap">Select Branch</label>\r\n    <select id=" countries" class=" block px-3 py-3 outline-none text-blue-800">\r\n      <option selected>Choose brances</option>\r\n      @for(branch of brances(); track $index){\r\n      <option value="{{branch.id}}">{{branch.name}}</option>\r\n      }\r\n    </select>\r\n  </form>\r\n</div>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(Branches, { className: "Branches", filePath: "src/app/components/pages/home/branches/branches.ts", lineNumber: 13 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Fbranches%2Fbranches.ts%40Branches";
  function Branches_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i05.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i05.\u0275\u0275replaceMetadata(Branches, m.default, [i05], [Component4], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Branches_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Branches_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/banner/banner.ts
import { Component as Component5, inject as inject4, signal as signal3, ChangeDetectorRef } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { NgClass as NgClass2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";
import * as i06 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var _c02 = (a0, a1) => ({ "bg-white/50": a0, "bg-white": a1 });
function Banner_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i06.\u0275\u0275getCurrentView();
    i06.\u0275\u0275elementStart(0, "div", 3)(1, "a", 8)(2, "div", 9)(3, "img", 10);
    i06.\u0275\u0275listener("error", function Banner_Conditional_0_For_3_Template_img_error_3_listener($event) {
      const banner_r4 = i06.\u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = i06.\u0275\u0275nextContext(2);
      return i06.\u0275\u0275resetView(ctx_r1.handleImageError($event, banner_r4.imageUrl));
    });
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275element(4, "div", 11);
    i06.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const banner_r4 = ctx.$implicit;
    const $index_r5 = ctx.$index;
    const ctx_r1 = i06.\u0275\u0275nextContext(2);
    i06.\u0275\u0275advance();
    i06.\u0275\u0275property("href", banner_r4.link || "#", i06.\u0275\u0275sanitizeUrl)("target", (banner_r4.link == null ? null : banner_r4.link.startsWith("http")) ? "_blank" : "_self");
    i06.\u0275\u0275advance(2);
    i06.\u0275\u0275property("src", ctx_r1.getBannerImageUrl(banner_r4.imageUrl), i06.\u0275\u0275sanitizeUrl)("alt", banner_r4.title || "Banner");
    i06.\u0275\u0275attribute("fetchpriority", $index_r5 === 0 ? "high" : "auto");
  }
}
function Banner_Conditional_0_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i06.\u0275\u0275getCurrentView();
    i06.\u0275\u0275elementStart(0, "span", 12);
    i06.\u0275\u0275listener("click", function Banner_Conditional_0_For_10_Template_span_click_0_listener() {
      const $index_r7 = i06.\u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = i06.\u0275\u0275nextContext(2);
      return i06.\u0275\u0275resetView(ctx_r1.goToSlide($index_r7));
    });
    i06.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const $index_r7 = ctx.$index;
    const ctx_r1 = i06.\u0275\u0275nextContext(2);
    i06.\u0275\u0275property("ngClass", i06.\u0275\u0275pureFunction2(1, _c02, $index_r7 != ctx_r1.currentSlide(), $index_r7 === ctx_r1.currentSlide()));
  }
}
function Banner_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i06.\u0275\u0275getCurrentView();
    i06.\u0275\u0275elementStart(0, "div", 1);
    i06.\u0275\u0275listener("mouseenter", function Banner_Conditional_0_Template_div_mouseenter_0_listener() {
      i06.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i06.\u0275\u0275nextContext();
      return i06.\u0275\u0275resetView(ctx_r1.stopAutoplay());
    })("mouseleave", function Banner_Conditional_0_Template_div_mouseleave_0_listener() {
      i06.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i06.\u0275\u0275nextContext();
      return i06.\u0275\u0275resetView(ctx_r1.startAutoplay());
    });
    i06.\u0275\u0275elementStart(1, "div", 2);
    i06.\u0275\u0275repeaterCreate(2, Banner_Conditional_0_For_3_Template, 5, 5, "div", 3, i06.\u0275\u0275repeaterTrackByIndex);
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275elementStart(4, "button", 4);
    i06.\u0275\u0275listener("click", function Banner_Conditional_0_Template_button_click_4_listener() {
      i06.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i06.\u0275\u0275nextContext();
      return i06.\u0275\u0275resetView(ctx_r1.prevSlide());
    });
    i06.\u0275\u0275text(5, "\u276E");
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275elementStart(6, "button", 5);
    i06.\u0275\u0275listener("click", function Banner_Conditional_0_Template_button_click_6_listener() {
      i06.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i06.\u0275\u0275nextContext();
      return i06.\u0275\u0275resetView(ctx_r1.nextSlide());
    });
    i06.\u0275\u0275text(7, "\u276F");
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275elementStart(8, "div", 6);
    i06.\u0275\u0275repeaterCreate(9, Banner_Conditional_0_For_10_Template, 1, 4, "span", 7, i06.\u0275\u0275repeaterTrackByIndex);
    i06.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i06.\u0275\u0275nextContext();
    i06.\u0275\u0275advance();
    i06.\u0275\u0275styleProp("transform", "translateX(-" + ctx_r1.currentSlide() * 100 + "%)");
    i06.\u0275\u0275advance();
    i06.\u0275\u0275repeater(ctx_r1.banners());
    i06.\u0275\u0275advance(7);
    i06.\u0275\u0275repeater(ctx_r1.banners());
  }
}
var Banner = class _Banner {
  homeServ = inject4(HomeServ);
  cdr = inject4(ChangeDetectorRef);
  banners = signal3([], __spreadValues({}, ngDevMode ? { debugName: "banners" } : {}));
  bannerlength = signal3(0, __spreadValues({}, ngDevMode ? { debugName: "bannerlength" } : {}));
  currentSlide = signal3(0, __spreadValues({}, ngDevMode ? { debugName: "currentSlide" } : {}));
  autoplayInterval;
  ngOnInit() {
    this.homeServ.getHomeData().subscribe({
      next: (res) => {
        const resbanners = res.banners?.filter((banner) => !banner.type || banner.type === "Main") || [];
        this.banners.set(resbanners);
        const length = resbanners.length;
        this.bannerlength.set(length);
        if (this.currentSlide() >= length && length > 0) {
          this.currentSlide.set(0);
        }
        if (length > 1) {
          this.preloadBannerImages(resbanners);
        }
        if (length > 0) {
          this.stopAutoplay();
          setTimeout(() => {
            this.startAutoplay();
          }, 0);
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Error fetching banners:", err);
        this.banners.set([]);
        this.bannerlength.set(0);
      }
    });
  }
  preloadBannerImages(banners) {
    setTimeout(() => {
      banners.forEach((banner, index) => {
        const imageUrl = this.getBannerImageUrl(banner.imageUrl);
        if (imageUrl) {
          const img = new Image();
          img.onload = () => {
            console.log(`Banner ${index} image preloaded:`, imageUrl);
          };
          img.onerror = () => {
            console.error(`Banner ${index} image failed to preload:`, imageUrl);
          };
          img.src = imageUrl;
        }
      });
    }, 100);
  }
  ngAfterViewInit() {
    this.cdr.detectChanges();
  }
  nextSlide() {
    const length = this.banners().length;
    if (length === 0)
      return;
    this.currentSlide.set((this.currentSlide() + 1) % length);
  }
  prevSlide() {
    const length = this.banners().length;
    if (length === 0)
      return;
    this.currentSlide.set((this.currentSlide() - 1 + length) % length);
  }
  goToSlide(index) {
    const length = this.banners().length;
    if (length === 0 || index < 0 || index >= length)
      return;
    this.currentSlide.set(index);
  }
  startAutoplay() {
    if (this.banners().length === 0)
      return;
    this.stopAutoplay();
    this.autoplayInterval = setInterval(() => {
      if (this.banners().length > 0) {
        this.nextSlide();
      }
    }, 3e3);
  }
  stopAutoplay() {
    clearInterval(this.autoplayInterval);
  }
  getBannerImageUrl(imageUrl) {
    if (!imageUrl)
      return "";
    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
      return imageUrl;
    }
    if (imageUrl.startsWith("/")) {
      return `http://localhost:5062${imageUrl}`;
    }
    if (imageUrl.startsWith("images/")) {
      return `http://localhost:5062/${imageUrl}`;
    }
    return `http://localhost:5062/images/banners/${imageUrl}`;
  }
  handleImageError(event, imageUrl) {
    const img = event.target;
    img.src = "assets/images/placeholder.jpg";
    if (imageUrl) {
      console.error("Banner image failed to load:", imageUrl);
    }
  }
  static \u0275fac = function Banner_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Banner)();
  };
  static \u0275cmp = /* @__PURE__ */ i06.\u0275\u0275defineComponent({ type: _Banner, selectors: [["app-banner"]], decls: 1, vars: 1, consts: [[1, "relative", "main-banner-slider"], [1, "relative", "main-banner-slider", 3, "mouseenter", "mouseleave"], [1, "flex", "transition-transform", "duration-500", "ease-in-out", "main-banner-container"], [1, "relative", "w-full", "flex-none", "main-banner-slide"], [1, "hidden", "md:block", "w-10", "h-10", "leading-5", "z-2", "cursor-pointer", "absolute", "text-white", "p-3", "border-none", "text-lg", "top-1/2", "transform", "-translate-y-1/2", "bg-black/50", "rounded-full", "left-2.5", "container", "mx-auto", "px-3", 3, "click"], [1, "hidden", "md:block", "next", "w-10", "h-10", "leading-5", "z-2", "cursor-pointer", "absolute", "text-white", "p-3", "border-none", "text-lg", "top-1/2", "transform", "-translate-y-1/2", "bg-black/50", "rounded-full", "right-2.5", "container", "mx-auto", "px-3", 3, "click"], [1, "z-2", "w-full", "absolute", "bottom-4", "text-center"], [1, "inline-block", "w-3", "h-3", "mx-1", "cursor-pointer", "rounded-full", 3, "ngClass"], [1, "banner-link", "block", "w-full", "overflow-hidden", "group", 3, "href", "target"], [1, "banner-image-wrapper", "relative", "overflow-hidden", "w-full"], ["loading", "eager", 1, "banner-image", "w-full", "h-auto", "object-contain", "block", "bg-rock-blue", "transition-transform", "duration-500", 3, "error", "src", "alt"], [1, "banner-overlay", "absolute", "inset-0", "bg-black/0", "group-hover:bg-black/10", "transition-all", "duration-500"], [1, "inline-block", "w-3", "h-3", "mx-1", "cursor-pointer", "rounded-full", 3, "click", "ngClass"]], template: function Banner_Template(rf, ctx) {
    if (rf & 1) {
      i06.\u0275\u0275conditionalCreate(0, Banner_Conditional_0_Template, 11, 2, "div", 0);
    }
    if (rf & 2) {
      i06.\u0275\u0275conditional(ctx.banners().length > 0 ? 0 : -1);
    }
  }, dependencies: [NgClass2], styles: ["\n\n@media (max-width: 767px) {\n  .main-banner-slider[_ngcontent-%COMP%] {\n    padding: 0;\n    height: auto;\n    min-height: 200px;\n    max-height: 40vh;\n    width: 100vw;\n    margin-left: calc(-50vw + 50%);\n    margin-right: calc(-50vw + 50%);\n    overflow: hidden;\n  }\n  .main-banner-container[_ngcontent-%COMP%] {\n    height: auto;\n    width: 100%;\n    overflow: hidden;\n  }\n  .main-banner-slide[_ngcontent-%COMP%] {\n    width: 100vw;\n    min-width: 100vw;\n    max-width: 100vw;\n    border-radius: 0;\n    overflow: hidden;\n    box-shadow: none;\n    height: auto;\n    display: flex;\n    align-items: center;\n    flex-shrink: 0;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-link[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n    height: auto;\n    border-radius: 0;\n    overflow: hidden;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-image-wrapper[_ngcontent-%COMP%] {\n    border-radius: 0;\n    overflow: hidden;\n    height: auto;\n    display: flex;\n    align-items: center;\n    width: 100%;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-image[_ngcontent-%COMP%] {\n    border-radius: 0;\n    width: 100%;\n    height: auto;\n    max-height: 40vh;\n    object-fit: contain;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-link[_ngcontent-%COMP%]:active   .banner-image[_ngcontent-%COMP%] {\n    transform: scale(1.02);\n  }\n}\n@media (min-width: 768px) {\n  .main-banner-slider[_ngcontent-%COMP%] {\n    height: 85vh;\n  }\n  .main-banner-container[_ngcontent-%COMP%] {\n    height: 100%;\n  }\n  .main-banner-slide[_ngcontent-%COMP%] {\n    height: 100%;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-link[_ngcontent-%COMP%] {\n    height: 100%;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-image-wrapper[_ngcontent-%COMP%] {\n    height: 100%;\n  }\n  .main-banner-slide[_ngcontent-%COMP%]   .banner-image[_ngcontent-%COMP%] {\n    height: 100%;\n    object-fit: cover;\n  }\n}\n.banner-link[_ngcontent-%COMP%] {\n  transition: all 0.3s ease;\n}\n.banner-link[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.banner-image-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n}\n.banner-image[_ngcontent-%COMP%] {\n  transition: transform 0.5s ease, filter 0.5s ease;\n}\n.banner-link[_ngcontent-%COMP%]:hover   .banner-image[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n  filter: brightness(1.05);\n}\n.banner-overlay[_ngcontent-%COMP%] {\n  transition: background-color 0.5s ease;\n  pointer-events: none;\n}\n.banner-link[_ngcontent-%COMP%]:hover   .banner-overlay[_ngcontent-%COMP%] {\n  background-color: rgba(0, 0, 0, 0.1);\n}\n/*# sourceMappingURL=banner.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassMetadata(Banner, [{
    type: Component5,
    args: [{ selector: "app-banner", imports: [NgClass2], template: `@if (banners().length > 0) {\r
<div class="relative main-banner-slider" (mouseenter)="stopAutoplay()" (mouseleave)="startAutoplay()">\r
  <div class="flex transition-transform duration-500 ease-in-out main-banner-container"\r
    [style.transform]="'translateX(-' + (currentSlide() * 100) + '%)'">\r
    @for (banner of banners(); track $index) {\r
    <div class="relative w-full flex-none main-banner-slide">\r
      <a \r
        [href]="banner.link || '#'" \r
        [target]="banner.link?.startsWith('http') ? '_blank' : '_self'"\r
        class="banner-link block w-full overflow-hidden group">\r
        <div class="banner-image-wrapper relative overflow-hidden w-full">\r
          <img \r
            [src]="getBannerImageUrl(banner.imageUrl)" \r
            [alt]="banner.title || 'Banner'"\r
            class="banner-image w-full h-auto object-contain block bg-rock-blue transition-transform duration-500"\r
            loading="eager"\r
            [attr.fetchpriority]="$index === 0 ? 'high' : 'auto'"\r
            (error)="handleImageError($event, banner.imageUrl)" />\r
          <div class="banner-overlay absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500"></div>\r
        </div>\r
      </a>\r
    </div>\r
    }\r
  </div>\r
\r
  <!-- ////////////// next/prev buttons //////////// -->\r
  <button\r
    class="hidden md:block w-10 h-10 leading-5 z-2 cursor-pointer absolute text-white p-3 border-none text-lg top-1/2 transform -translate-y-1/2 bg-black/50 rounded-full left-2.5 container mx-auto px-3"\r
    (click)="prevSlide()">&#10094;</button>\r
  <button\r
    class="hidden md:block next w-10 h-10 leading-5 z-2 cursor-pointer absolute text-white p-3 border-none text-lg top-1/2 transform -translate-y-1/2 bg-black/50 rounded-full right-2.5 container mx-auto px-3"\r
    (click)="nextSlide()">&#10095;</button>\r
\r
  <!-- ////////// pagination ///////////// -->\r
  <div class="z-2 w-full absolute bottom-4 text-center">\r
    @for (banner of banners(); track $index) {\r
    <span (click)="goToSlide($index)" class="inline-block w-3 h-3 mx-1 cursor-pointer rounded-full " [ngClass]="{\r
        'bg-white/50': $index != currentSlide() ,'bg-white': $index === currentSlide()}"></span>\r
    }\r
  </div>\r
</div>\r
}\r
`, styles: ["/* src/app/components/pages/home/banner/banner.css */\n@media (max-width: 767px) {\n  .main-banner-slider {\n    padding: 0;\n    height: auto;\n    min-height: 200px;\n    max-height: 40vh;\n    width: 100vw;\n    margin-left: calc(-50vw + 50%);\n    margin-right: calc(-50vw + 50%);\n    overflow: hidden;\n  }\n  .main-banner-container {\n    height: auto;\n    width: 100%;\n    overflow: hidden;\n  }\n  .main-banner-slide {\n    width: 100vw;\n    min-width: 100vw;\n    max-width: 100vw;\n    border-radius: 0;\n    overflow: hidden;\n    box-shadow: none;\n    height: auto;\n    display: flex;\n    align-items: center;\n    flex-shrink: 0;\n  }\n  .main-banner-slide .banner-link {\n    display: block;\n    width: 100%;\n    height: auto;\n    border-radius: 0;\n    overflow: hidden;\n  }\n  .main-banner-slide .banner-image-wrapper {\n    border-radius: 0;\n    overflow: hidden;\n    height: auto;\n    display: flex;\n    align-items: center;\n    width: 100%;\n  }\n  .main-banner-slide .banner-image {\n    border-radius: 0;\n    width: 100%;\n    height: auto;\n    max-height: 40vh;\n    object-fit: contain;\n  }\n  .main-banner-slide .banner-link:active .banner-image {\n    transform: scale(1.02);\n  }\n}\n@media (min-width: 768px) {\n  .main-banner-slider {\n    height: 85vh;\n  }\n  .main-banner-container {\n    height: 100%;\n  }\n  .main-banner-slide {\n    height: 100%;\n  }\n  .main-banner-slide .banner-link {\n    height: 100%;\n  }\n  .main-banner-slide .banner-image-wrapper {\n    height: 100%;\n  }\n  .main-banner-slide .banner-image {\n    height: 100%;\n    object-fit: cover;\n  }\n}\n.banner-link {\n  transition: all 0.3s ease;\n}\n.banner-link:hover {\n  transform: translateY(-2px);\n}\n.banner-image-wrapper {\n  position: relative;\n  overflow: hidden;\n}\n.banner-image {\n  transition: transform 0.5s ease, filter 0.5s ease;\n}\n.banner-link:hover .banner-image {\n  transform: scale(1.05);\n  filter: brightness(1.05);\n}\n.banner-overlay {\n  transition: background-color 0.5s ease;\n  pointer-events: none;\n}\n.banner-link:hover .banner-overlay {\n  background-color: rgba(0, 0, 0, 0.1);\n}\n/*# sourceMappingURL=banner.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassDebugInfo(Banner, { className: "Banner", filePath: "src/app/components/pages/home/banner/banner.ts", lineNumber: 12 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Fbanner%2Fbanner.ts%40Banner";
  function Banner_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i06.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i06.\u0275\u0275replaceMetadata(Banner, m.default, [i06], [NgClass2, Component5], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Banner_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Banner_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/categories-section/categories-section.ts
import { Component as Component6, inject as inject5, signal as signal4 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { Router } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import * as i07 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
function CategoriesSection_For_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i07.\u0275\u0275getCurrentView();
    i07.\u0275\u0275domElementStart(0, "div", 7);
    i07.\u0275\u0275domListener("click", function CategoriesSection_For_7_Conditional_0_Template_div_click_0_listener() {
      i07.\u0275\u0275restoreView(_r1);
      const category_r2 = i07.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i07.\u0275\u0275nextContext();
      return i07.\u0275\u0275resetView(ctx_r2.navigateToCategory(category_r2.id));
    });
    i07.\u0275\u0275domElementStart(1, "div", 8);
    i07.\u0275\u0275domElement(2, "img", 9);
    i07.\u0275\u0275domElementEnd();
    i07.\u0275\u0275domElementStart(3, "h2", 10);
    i07.\u0275\u0275text(4);
    i07.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const category_r2 = i07.\u0275\u0275nextContext().$implicit;
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275domProperty("src", category_r2.imageUrl, i07.\u0275\u0275sanitizeUrl)("alt", category_r2.name);
    i07.\u0275\u0275advance(2);
    i07.\u0275\u0275textInterpolate(category_r2.name);
  }
}
function CategoriesSection_For_7_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275conditionalCreate(0, CategoriesSection_For_7_Conditional_0_Template, 5, 3, "div", 6);
  }
  if (rf & 2) {
    const category_r2 = ctx.$implicit;
    i07.\u0275\u0275conditional(category_r2.imageUrl && category_r2.imageUrl.trim() !== "" ? 0 : -1);
  }
}
function CategoriesSection_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275domElementStart(0, "div", 5);
    i07.\u0275\u0275domElement(1, "div", 11);
    i07.\u0275\u0275domElementEnd();
  }
}
var CategoriesSection = class _CategoriesSection {
  ngOnInit() {
    this.getCategories();
  }
  homeServ = inject5(HomeServ);
  router = inject5(Router);
  categories = signal4([], __spreadValues({}, ngDevMode ? { debugName: "categories" } : {}));
  isLoading = signal4(true, __spreadValues({}, ngDevMode ? { debugName: "isLoading" } : {}));
  getCategories() {
    this.isLoading.set(true);
    this.homeServ.getHomeData().subscribe({
      next: (res) => {
        const categoriesWithImages = (res.categories || []).filter((category) => category.imageUrl && category.imageUrl.trim() !== "");
        this.categories.set(categoriesWithImages);
        this.isLoading.set(false);
        console.log("Categories with images:", this.categories());
      },
      error: (err) => {
        console.error("Error loading categories:", err);
        this.isLoading.set(false);
      }
    });
  }
  navigateToCategory(categoryId) {
    if (categoryId) {
      this.router.navigate(["/category", categoryId]);
    }
  }
  static \u0275fac = function CategoriesSection_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoriesSection)();
  };
  static \u0275cmp = /* @__PURE__ */ i07.\u0275\u0275defineComponent({ type: _CategoriesSection, selectors: [["app-categories-section"]], decls: 9, vars: 1, consts: [[1, "container", "px-3", "mx-auto", "py-10", "mb-3"], [1, "flex", "items-center", "mb-10", "text-2xl", "gap-2", "justify-center"], [1, "fa-solid", "fa-seedling", "text-[var(--accent)]", "font-bold", "text-3xl", "md:text-4xl", "animate-pulse", 2, "animation", "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"], [1, "text-3xl", "md:text-4xl", "font-bold", "text-[var(--text-primary)]"], [1, "grid", "grid-cols-2", "sm:grid-cols-3", "md:grid-cols-4", "lg:grid-cols-5", "justify-between", "items-center", "gap-4", "md:gap-6"], [1, "col-span-full", "flex", "justify-center", "items-center", "py-20"], [1, "text-center", "group", "cursor-pointer", "category-item", "transition-all", "duration-300"], [1, "text-center", "group", "cursor-pointer", "category-item", "transition-all", "duration-300", 3, "click"], [1, "category-image-wrapper", "bg-gradient-to-br", "from-[var(--secondary)]", "to-[var(--background)]", "w-32", "h-32", "md:w-40", "md:h-40", "rounded-full", "overflow-hidden", "mx-auto", "shadow-lg", "group-hover:shadow-2xl", "border-4", "border-[var(--bg-card)]", "group-hover:border-[var(--accent)]", "transition-all", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", "box-shadow", "0 8px 20px var(--shadow-md)"], [1, "category-image", "w-full", "h-full", "max-w-full", "max-h-full", "object-cover", "transition-transform", "duration-500", 2, "transition-timing-function", "var(--ease-smooth)", 3, "src", "alt"], [1, "mt-3", "text-[var(--text-primary)]", "font-semibold", "group-hover:text-[var(--accent)]", "transition-colors", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "animate-spin", "rounded-full", "h-12", "w-12", "border-t-2", "border-b-2", "border-[var(--accent)]"]], template: function CategoriesSection_Template(rf, ctx) {
    if (rf & 1) {
      i07.\u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
      i07.\u0275\u0275domElement(2, "i", 2);
      i07.\u0275\u0275domElementStart(3, "h2", 3);
      i07.\u0275\u0275text(4, "Our Categories");
      i07.\u0275\u0275domElementEnd()();
      i07.\u0275\u0275domElementStart(5, "div", 4);
      i07.\u0275\u0275repeaterCreate(6, CategoriesSection_For_7_Template, 1, 1, null, null, i07.\u0275\u0275repeaterTrackByIndex);
      i07.\u0275\u0275conditionalCreate(8, CategoriesSection_Conditional_8_Template, 2, 0, "div", 5);
      i07.\u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      i07.\u0275\u0275advance(6);
      i07.\u0275\u0275repeater(ctx.categories());
      i07.\u0275\u0275advance(2);
      i07.\u0275\u0275conditional(ctx.isLoading() || ctx.categories().length === 0 ? 8 : -1);
    }
  }, styles: ["\n\n.category-item[_ngcontent-%COMP%] {\n  transition: all 0.3s ease;\n}\n.category-item[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.category-image-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n}\n.category-image[_ngcontent-%COMP%] {\n  transition: transform 0.5s ease, filter 0.5s ease;\n}\n.category-item[_ngcontent-%COMP%]:hover   .category-image[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n  filter: brightness(1.05);\n}\n/*# sourceMappingURL=categories-section.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassMetadata(CategoriesSection, [{
    type: Component6,
    args: [{ selector: "app-categories-section", imports: [], template: `<div class=" container px-3 mx-auto py-10 mb-3 ">\r
  <div class=" flex items-center mb-10 text-2xl gap-2  justify-center ">\r
    <i class="fa-solid fa-seedling text-[var(--accent)] font-bold text-3xl md:text-4xl animate-pulse" style="animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;"></i>\r
    <h2 class="text-3xl md:text-4xl font-bold text-[var(--text-primary)]">Our Categories</h2>\r
  </div>\r
  <div class=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 justify-between items-center gap-4 md:gap-6">\r
\r
    @for (category of categories(); track $index) {\r
      @if (category.imageUrl && category.imageUrl.trim() !== '') {\r
        <div\r
          (click)="navigateToCategory(category.id)"\r
          class="text-center group cursor-pointer category-item transition-all duration-300"\r
        >\r
          <div class="category-image-wrapper bg-gradient-to-br from-[var(--secondary)] to-[var(--background)] w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mx-auto shadow-lg group-hover:shadow-2xl border-4 border-[var(--bg-card)] group-hover:border-[var(--accent)] transition-all duration-300" style="transition-timing-function: var(--ease-smooth); box-shadow: 0 8px 20px var(--shadow-md);">\r
            <img [src]="category.imageUrl" [alt]="category.name" class="category-image w-full h-full max-w-full max-h-full object-cover transition-transform duration-500" style="transition-timing-function: var(--ease-smooth);">\r
          </div>\r
          <h2 class="mt-3 text-[var(--text-primary)] font-semibold group-hover:text-[var(--accent)] transition-colors duration-300" style="transition-timing-function: var(--ease-smooth);">{{category.name}}</h2>\r
        </div>\r
      }\r
    }\r
    @if (isLoading() || categories().length === 0) {\r
      <div class="col-span-full flex justify-center items-center py-20">\r
        <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--accent)]"></div>\r
      </div>\r
    }\r
  </div>\r
</div>\r
`, styles: ["/* src/app/components/pages/home/categories-section/categories-section.css */\n.category-item {\n  transition: all 0.3s ease;\n}\n.category-item:hover {\n  transform: translateY(-2px);\n}\n.category-image-wrapper {\n  position: relative;\n  overflow: hidden;\n}\n.category-image {\n  transition: transform 0.5s ease, filter 0.5s ease;\n}\n.category-item:hover .category-image {\n  transform: scale(1.05);\n  filter: brightness(1.05);\n}\n/*# sourceMappingURL=categories-section.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassDebugInfo(CategoriesSection, { className: "CategoriesSection", filePath: "src/app/components/pages/home/categories-section/categories-section.ts", lineNumber: 12 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Fcategories-section%2Fcategories-section.ts%40CategoriesSection";
  function CategoriesSection_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i07.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i07.\u0275\u0275replaceMetadata(CategoriesSection, m.default, [i07], [Component6], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && CategoriesSection_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && CategoriesSection_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/categories-products-section/categories-products-section.ts
import { Component as Component7, inject as inject6, signal as signal5 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { CommonModule as CommonModule2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";
import { RouterLink as RouterLink2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import * as i08 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i12 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";
var _c03 = (a0) => ["/category", a0];
var _forTrack02 = ($index, $item) => $item.category_id;
var _forTrack1 = ($index, $item) => $item.sku_id;
function CategoriesProductsSection_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275elementStart(0, "div", 0);
    i08.\u0275\u0275element(1, "div", 3);
    i08.\u0275\u0275elementEnd();
  }
}
function CategoriesProductsSection_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275elementStart(0, "div", 1);
    i08.\u0275\u0275text(1);
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i08.\u0275\u0275nextContext();
    i08.\u0275\u0275advance();
    i08.\u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Conditional_7_For_4_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275elementStart(0, "div", 13);
    i08.\u0275\u0275element(1, "app-product-card", 14);
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r4 = ctx.$implicit;
    const ctx_r0 = i08.\u0275\u0275nextContext(4);
    i08.\u0275\u0275advance();
    i08.\u0275\u0275property("productdata", ctx_r0.convertProduct(product_r4));
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "button", 15);
    i08.\u0275\u0275listener("click", function CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Conditional_5_Template_button_click_0_listener() {
      i08.\u0275\u0275restoreView(_r5);
      const category_r3 = i08.\u0275\u0275nextContext(2).$implicit;
      const ctx_r0 = i08.\u0275\u0275nextContext(2);
      return i08.\u0275\u0275resetView(ctx_r0.scrollLeft(category_r3.category_id, "carousel-" + category_r3.category_id));
    });
    i08.\u0275\u0275element(1, "i", 16);
    i08.\u0275\u0275elementEnd();
    i08.\u0275\u0275elementStart(2, "button", 17);
    i08.\u0275\u0275listener("click", function CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Conditional_5_Template_button_click_2_listener() {
      i08.\u0275\u0275restoreView(_r5);
      const category_r3 = i08.\u0275\u0275nextContext(2).$implicit;
      const ctx_r0 = i08.\u0275\u0275nextContext(2);
      return i08.\u0275\u0275resetView(ctx_r0.scrollRight(category_r3.category_id, "carousel-" + category_r3.category_id));
    });
    i08.\u0275\u0275element(3, "i", 18);
    i08.\u0275\u0275elementEnd();
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "div", 9)(1, "div", 11)(2, "div", 12);
    i08.\u0275\u0275listener("wheel", function CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Template_div_wheel_2_listener($event) {
      i08.\u0275\u0275restoreView(_r2);
      const category_r3 = i08.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i08.\u0275\u0275nextContext(2);
      return i08.\u0275\u0275resetView(ctx_r0.preventWheelScroll($event, "carousel-" + category_r3.category_id));
    });
    i08.\u0275\u0275repeaterCreate(3, CategoriesProductsSection_Conditional_2_For_2_Conditional_7_For_4_Template, 2, 1, "div", 13, _forTrack1);
    i08.\u0275\u0275elementEnd()();
    i08.\u0275\u0275conditionalCreate(5, CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Conditional_5_Template, 4, 0);
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r3 = i08.\u0275\u0275nextContext().$implicit;
    i08.\u0275\u0275advance(2);
    i08.\u0275\u0275property("id", i08.\u0275\u0275interpolate1("carousel-", category_r3.category_id));
    i08.\u0275\u0275advance();
    i08.\u0275\u0275repeater(category_r3.products);
    i08.\u0275\u0275advance(2);
    i08.\u0275\u0275conditional(category_r3.products.length > 4 ? 5 : -1);
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275elementStart(0, "div", 10);
    i08.\u0275\u0275text(1, " No products available ");
    i08.\u0275\u0275elementEnd();
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "div", 19)(1, "div", 20)(2, "a", 21)(3, "div", 22)(4, "img", 23);
    i08.\u0275\u0275listener("error", function CategoriesProductsSection_Conditional_2_For_2_Conditional_9_Conditional_1_Template_img_error_4_listener($event) {
      i08.\u0275\u0275restoreView(_r6);
      return i08.\u0275\u0275resetView($event.target.src = "assets/images/placeholder.jpg");
    });
    i08.\u0275\u0275elementEnd();
    i08.\u0275\u0275element(5, "div", 24);
    i08.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    i08.\u0275\u0275nextContext();
    const banner_r7 = i08.\u0275\u0275readContextLet(0);
    const ctx_r0 = i08.\u0275\u0275nextContext(3);
    i08.\u0275\u0275advance(2);
    i08.\u0275\u0275property("href", banner_r7.link || "#", i08.\u0275\u0275sanitizeUrl)("target", (banner_r7.link == null ? null : banner_r7.link.startsWith("http")) ? "_blank" : "_self");
    i08.\u0275\u0275advance(2);
    i08.\u0275\u0275property("src", ctx_r0.getBannerImageUrl(banner_r7.imageUrl), i08.\u0275\u0275sanitizeUrl)("alt", banner_r7.title);
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275declareLet(0);
    i08.\u0275\u0275conditionalCreate(1, CategoriesProductsSection_Conditional_2_For_2_Conditional_9_Conditional_1_Template, 6, 4, "div", 19);
  }
  if (rf & 2) {
    const \u0275$index_13_r8 = i08.\u0275\u0275nextContext().$index;
    const banner_r9 = i08.\u0275\u0275storeLet(i08.\u0275\u0275nextContext(2).getBannerForIndex(\u0275$index_13_r8));
    i08.\u0275\u0275advance();
    i08.\u0275\u0275conditional(banner_r9 ? 1 : -1);
  }
}
function CategoriesProductsSection_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "h2", 7);
    i08.\u0275\u0275text(4);
    i08.\u0275\u0275elementEnd();
    i08.\u0275\u0275elementStart(5, "a", 8);
    i08.\u0275\u0275text(6, " View All ");
    i08.\u0275\u0275elementEnd()()();
    i08.\u0275\u0275conditionalCreate(7, CategoriesProductsSection_Conditional_2_For_2_Conditional_7_Template, 6, 3, "div", 9)(8, CategoriesProductsSection_Conditional_2_For_2_Conditional_8_Template, 2, 0, "div", 10);
    i08.\u0275\u0275elementEnd();
    i08.\u0275\u0275conditionalCreate(9, CategoriesProductsSection_Conditional_2_For_2_Conditional_9_Template, 2, 2);
  }
  if (rf & 2) {
    const category_r3 = ctx.$implicit;
    const \u0275$index_13_r8 = ctx.$index;
    const ctx_r0 = i08.\u0275\u0275nextContext(2);
    i08.\u0275\u0275advance(4);
    i08.\u0275\u0275textInterpolate1(" ", category_r3.category_name_en, " ");
    i08.\u0275\u0275advance();
    i08.\u0275\u0275property("routerLink", i08.\u0275\u0275pureFunction1(4, _c03, category_r3.category_id));
    i08.\u0275\u0275advance(2);
    i08.\u0275\u0275conditional(category_r3.products && category_r3.products.length > 0 ? 7 : 8);
    i08.\u0275\u0275advance(2);
    i08.\u0275\u0275conditional(\u0275$index_13_r8 < ctx_r0.categories().length - 1 ? 9 : -1);
  }
}
function CategoriesProductsSection_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275elementStart(0, "div", 2);
    i08.\u0275\u0275repeaterCreate(1, CategoriesProductsSection_Conditional_2_For_2_Template, 10, 6, null, null, _forTrack02);
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i08.\u0275\u0275nextContext();
    i08.\u0275\u0275advance();
    i08.\u0275\u0275repeater(ctx_r0.categories());
  }
}
var CategoriesProductsSection = class _CategoriesProductsSection {
  homeServ = inject6(HomeServ);
  categories = signal5([], __spreadValues({}, ngDevMode ? { debugName: "categories" } : {}));
  banners = signal5([], __spreadValues({}, ngDevMode ? { debugName: "banners" } : {}));
  isLoading = signal5(true, __spreadValues({}, ngDevMode ? { debugName: "isLoading" } : {}));
  error = signal5(null, __spreadValues({}, ngDevMode ? { debugName: "error" } : {}));
  // Track scroll positions for each carousel
  scrollPositions = /* @__PURE__ */ new Map();
  ngOnInit() {
    this.loadData();
  }
  loadData() {
    this.isLoading.set(true);
    this.homeServ.getTopRankedCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
        this.isLoading.set(false);
        setTimeout(() => {
          categories.forEach((category) => {
            const carousel = document.getElementById(`carousel-${category.category_id}`);
            if (carousel) {
              carousel.style.transform = "translateX(0px)";
              this.scrollPositions.set(category.category_id, 0);
            }
          });
        }, 100);
      },
      error: (err) => {
        console.error("Error loading categories:", err);
        this.error.set("Failed to load categories");
        this.isLoading.set(false);
      }
    });
    this.homeServ.getMiddleBanners().subscribe({
      next: (banners) => {
        this.banners.set(banners);
      },
      error: (err) => {
        console.error("Error loading banners:", err);
      }
    });
  }
  // Get a single banner for a specific category index (cycling through available banners)
  getBannerForIndex(index) {
    const banners = this.banners();
    if (banners.length === 0)
      return null;
    return banners[index % banners.length];
  }
  // Scroll carousel left - use native scroll on mobile, transform on desktop
  scrollLeft(categoryId, carouselId) {
    const carousel = document.getElementById(carouselId);
    if (!carousel)
      return;
    const isMobile = window.innerWidth < 768;
    const scrollAmount = 300;
    if (isMobile) {
      carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      const currentPos = this.scrollPositions.get(categoryId) || 0;
      const newPos = Math.max(0, currentPos - scrollAmount);
      carousel.style.transform = `translateX(-${newPos}px)`;
      carousel.style.transition = "transform 0.3s ease";
      this.scrollPositions.set(categoryId, newPos);
    }
  }
  // Scroll carousel right - use native scroll on mobile, transform on desktop
  scrollRight(categoryId, carouselId) {
    const carousel = document.getElementById(carouselId);
    if (!carousel)
      return;
    const isMobile = window.innerWidth < 768;
    const scrollAmount = 300;
    if (isMobile) {
      carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
    } else {
      const currentPos = this.scrollPositions.get(categoryId) || 0;
      const container = carousel.parentElement;
      if (container) {
        const maxScroll = Math.max(0, carousel.scrollWidth - container.clientWidth);
        const newPos = Math.min(maxScroll, currentPos + scrollAmount);
        carousel.style.transform = `translateX(-${newPos}px)`;
        carousel.style.transition = "transform 0.3s ease";
        this.scrollPositions.set(categoryId, newPos);
      }
    }
  }
  // Prevent wheel scrolling on carousels
  preventWheelScroll(event, carouselId) {
    const carousel = document.getElementById(carouselId);
    if (carousel && event.deltaX !== 0) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
  // Get banner image URL with proper backend URL
  getBannerImageUrl(imageUrl) {
    if (!imageUrl)
      return "";
    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
      return imageUrl;
    }
    if (imageUrl.startsWith("/")) {
      return `http://localhost:5062${imageUrl}`;
    }
    if (imageUrl.startsWith("images/")) {
      return `http://localhost:5062/${imageUrl}`;
    }
    return `http://localhost:5062/images/banners/${imageUrl}`;
  }
  // Get product image URL with proper backend URL
  getProductImageUrl(imageUrl) {
    if (!imageUrl)
      return "";
    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
      return imageUrl;
    }
    if (imageUrl.startsWith("/")) {
      return `http://localhost:5062${imageUrl}`;
    }
    if (imageUrl.startsWith("images/")) {
      return `http://localhost:5062/${imageUrl}`;
    }
    return `http://localhost:5062/images/products/${imageUrl}`;
  }
  // Convert product to format expected by ProductCard
  convertProduct(product) {
    let imageUrl = product.images?.[0]?.image_url || "";
    if (imageUrl) {
      imageUrl = this.getProductImageUrl(imageUrl);
    }
    const stock = product.available_stock > 0 ? [{
      productId: product.sku_id,
      productName: product.product_name_en,
      branchId: 0,
      // Default branch
      branchName: "Main Branch",
      quantity: product.available_stock,
      minimumStockLevel: 10,
      maximumStockLevel: 100,
      lastRestocked: (/* @__PURE__ */ new Date()).toISOString(),
      isLowStock: product.available_stock < 10,
      isOutOfStock: product.available_stock === 0
    }] : [];
    return {
      id: product.sku_id,
      name: product.product_name_en,
      description: product.description || "",
      price: product.price_before || product.price_after,
      discountPrice: product.price_before && product.price_before > product.price_after ? product.price_after : void 0,
      imageUrl,
      isPrescriptionRequired: false,
      isActive: product.available_stock > 0,
      categoryId: product.category_id,
      categoryName: "",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      rank: product.item_rank,
      maxOrderQuantity: void 0,
      stock,
      isFav: false,
      quantity: 0
    };
  }
  static \u0275fac = function CategoriesProductsSection_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoriesProductsSection)();
  };
  static \u0275cmp = /* @__PURE__ */ i08.\u0275\u0275defineComponent({ type: _CategoriesProductsSection, selectors: [["app-categories-products-section"]], decls: 3, vars: 1, consts: [[1, "flex", "justify-center", "items-center", "py-20"], [1, "text-center", "py-8", "text-red-500"], [1, "py-8"], [1, "animate-spin", "rounded-full", "h-12", "w-12", "border-t-2", "border-b-2", "border-[var(--accent)]"], [1, "mb-8"], [1, "container", "px-3", "mx-auto", "mb-4"], [1, "flex", "justify-between", "items-center"], [1, "text-2xl", "md:text-3xl", "font-bold", "text-[var(--text-primary)]"], [1, "text-[var(--accent)]", "hover:text-[var(--primary)]", "text-sm", "font-medium", 3, "routerLink"], [1, "container", "px-3", "mx-auto", "relative"], [1, "text-center", "py-8", "text-gray-500"], [1, "carousel-wrapper"], [1, "flex", "gap-4", "pb-4", "carousel-content", 2, "touch-action", "pan-x", 3, "wheel", "id"], [1, "flex-shrink-0", "w-[180px]", "md:w-[260px]"], [1, "w-full", 3, "productdata"], [1, "hidden", "md:block", "absolute", "left-4", "top-1/2", "-translate-y-1/2", "bg-black/80", "hover:bg-black", "text-white", "p-2", "rounded-full", "z-10", "transition-all", 3, "click"], [1, "fas", "fa-chevron-left"], [1, "hidden", "md:block", "absolute", "right-4", "top-1/2", "-translate-y-1/2", "bg-black/80", "hover:bg-black", "text-white", "p-2", "rounded-full", "z-10", "transition-all", 3, "click"], [1, "fas", "fa-chevron-right"], [1, "py-5", "mb-8", "w-full"], [1, "w-full"], [1, "banner-link", "block", "w-full", "overflow-hidden", "rounded-xl", "px-4", "md:px-8", "lg:px-12", "group", 3, "href", "target"], [1, "banner-image-wrapper", "relative", "overflow-hidden", "rounded-xl"], ["loading", "lazy", 1, "banner-image", "w-full", "h-auto", "object-contain", "transition-transform", "duration-500", 3, "error", "src", "alt"], [1, "banner-overlay", "absolute", "inset-0", "bg-black/0", "group-hover:bg-black/10", "transition-all", "duration-500"]], template: function CategoriesProductsSection_Template(rf, ctx) {
    if (rf & 1) {
      i08.\u0275\u0275conditionalCreate(0, CategoriesProductsSection_Conditional_0_Template, 2, 0, "div", 0)(1, CategoriesProductsSection_Conditional_1_Template, 2, 1, "div", 1)(2, CategoriesProductsSection_Conditional_2_Template, 3, 0, "div", 2);
    }
    if (rf & 2) {
      i08.\u0275\u0275conditional(ctx.isLoading() || ctx.categories().length === 0 ? 0 : ctx.error() ? 1 : 2);
    }
  }, dependencies: [CommonModule2, i12.NgClass, i12.NgComponentOutlet, i12.NgForOf, i12.NgIf, i12.NgTemplateOutlet, i12.NgStyle, i12.NgSwitch, i12.NgSwitchCase, i12.NgSwitchDefault, i12.NgPlural, i12.NgPluralCase, RouterLink2, ProductCard, i12.AsyncPipe, i12.UpperCasePipe, i12.LowerCasePipe, i12.JsonPipe, i12.SlicePipe, i12.DecimalPipe, i12.PercentPipe, i12.TitleCasePipe, i12.CurrencyPipe, i12.DatePipe, i12.I18nPluralPipe, i12.I18nSelectPipe, i12.KeyValuePipe], styles: ["\n\n.scrollbar-hide[_ngcontent-%COMP%] {\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.scrollbar-hide[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n[id^=carousel-][_ngcontent-%COMP%] {\n  scroll-behavior: smooth;\n}\n[id^=carousel-][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 180px;\n  max-width: 180px;\n  min-width: 180px;\n}\n@media (min-width: 768px) {\n  [id^=carousel-][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    width: 260px;\n    max-width: 260px;\n    min-width: 260px;\n  }\n}\n.carousel-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n@media (max-width: 767px) {\n  .carousel-wrapper[_ngcontent-%COMP%] {\n    overflow-x: auto;\n    overflow-y: hidden;\n    -webkit-overflow-scrolling: touch;\n    scroll-snap-type: x mandatory;\n    scrollbar-width: none;\n    -ms-overflow-style: none;\n    touch-action: pan-x pan-y pinch-zoom;\n    width: 100%;\n    position: relative;\n  }\n  .carousel-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n    display: none;\n  }\n  .carousel-content[_ngcontent-%COMP%] {\n    display: flex;\n    scroll-behavior: smooth;\n    width: max-content;\n    min-width: 100%;\n    transform: none !important;\n    transition: none !important;\n  }\n  .carousel-content[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    scroll-snap-align: start;\n    flex-shrink: 0;\n  }\n  .carousel-content[_ngcontent-%COMP%]   app-product-card[_ngcontent-%COMP%] {\n    pointer-events: auto;\n    touch-action: manipulation;\n  }\n}\n@media (min-width: 768px) {\n  .carousel-wrapper[_ngcontent-%COMP%] {\n    overflow: hidden;\n  }\n  [id^=carousel-][_ngcontent-%COMP%] {\n    display: flex;\n    will-change: transform;\n    touch-action: pan-y;\n  }\n}\n[id^=banner-carousel-][_ngcontent-%COMP%] {\n  scroll-behavior: smooth;\n}\n[id^=banner-carousel-][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 100%;\n  min-width: 100%;\n}\n.banner-link[_ngcontent-%COMP%] {\n  transition: all 0.3s ease;\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n@media (min-width: 768px) {\n  .banner-link[_ngcontent-%COMP%] {\n    padding-left: 2rem;\n    padding-right: 2rem;\n  }\n}\n@media (min-width: 1024px) {\n  .banner-link[_ngcontent-%COMP%] {\n    padding-left: 3rem;\n    padding-right: 3rem;\n  }\n}\n.banner-image-wrapper[_ngcontent-%COMP%]   .banner-image[_ngcontent-%COMP%] {\n  height: auto;\n  width: 100%;\n  object-fit: contain;\n}\n.banner-link[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n}\n.banner-image-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n}\n.banner-image[_ngcontent-%COMP%] {\n  transition: transform 0.5s ease, filter 0.5s ease;\n}\n.banner-link[_ngcontent-%COMP%]:hover   .banner-image[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n  filter: brightness(1.05);\n}\n.banner-overlay[_ngcontent-%COMP%] {\n  transition: background-color 0.5s ease;\n  pointer-events: none;\n}\n@media (min-width: 768px) {\n  .scrollbar-hide[_ngcontent-%COMP%]:hover {\n    scrollbar-width: thin;\n  }\n  .scrollbar-hide[_ngcontent-%COMP%]:hover::-webkit-scrollbar {\n    display: block;\n    height: 6px;\n  }\n  .scrollbar-hide[_ngcontent-%COMP%]:hover::-webkit-scrollbar-track {\n    background: #f1f1f1;\n    border-radius: 10px;\n  }\n  .scrollbar-hide[_ngcontent-%COMP%]:hover::-webkit-scrollbar-thumb {\n    background: var(--accent);\n    border-radius: 10px;\n  }\n}\n/*# sourceMappingURL=categories-products-section.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassMetadata(CategoriesProductsSection, [{
    type: Component7,
    args: [{ selector: "app-categories-products-section", standalone: true, imports: [CommonModule2, RouterLink2, ProductCard], template: `@if (isLoading() || categories().length === 0) {\r
  <div class="flex justify-center items-center py-20">\r
    <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--accent)]"></div>\r
  </div>\r
} @else if (error()) {\r
  <div class="text-center py-8 text-red-500">\r
    {{ error() }}\r
  </div>\r
} @else {\r
  <div class="py-8">\r
    @for (category of categories(); track category.category_id; let i = $index) {\r
      <!-- Category Section -->\r
      <div class="mb-8">\r
        <div class="container px-3 mx-auto mb-4">\r
          <div class="flex justify-between items-center">\r
            <h2 class="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">\r
              {{ category.category_name_en }}\r
            </h2>\r
            <a \r
              [routerLink]="['/category', category.category_id]" \r
              class="text-[var(--accent)] hover:text-[var(--primary)] text-sm font-medium">\r
              View All\r
            </a>\r
          </div>\r
        </div>\r
\r
        <!-- Products Carousel -->\r
        @if (category.products && category.products.length > 0) {\r
          <div class="container px-3 mx-auto relative">\r
            <div class="carousel-wrapper">\r
              <div \r
                id="carousel-{{ category.category_id }}"\r
                class="flex gap-4 pb-4 carousel-content"\r
                (wheel)="preventWheelScroll($event, 'carousel-' + category.category_id)"\r
                style="touch-action: pan-x;">\r
                @for (product of category.products; track product.sku_id) {\r
                  <div class="flex-shrink-0 w-[180px] md:w-[260px]">\r
                    <app-product-card \r
                      [productdata]="convertProduct(product)" \r
                      class="w-full" />\r
                  </div>\r
                }\r
              </div>\r
            </div>\r
\r
            <!-- Carousel Navigation Arrows -->\r
            @if (category.products.length > 4) {\r
              <button\r
                (click)="scrollLeft(category.category_id, 'carousel-' + category.category_id)"\r
                class="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black text-white p-2 rounded-full z-10 transition-all">\r
                <i class="fas fa-chevron-left"></i>\r
              </button>\r
              <button\r
                (click)="scrollRight(category.category_id, 'carousel-' + category.category_id)"\r
                class="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black text-white p-2 rounded-full z-10 transition-all">\r
                <i class="fas fa-chevron-right"></i>\r
              </button>\r
            }\r
          </div>\r
        } @else {\r
          <div class="text-center py-8 text-gray-500">\r
            No products available\r
          </div>\r
        }\r
      </div>\r
\r
      <!-- Show one banner after each category -->\r
      @if (i < categories().length - 1) {\r
        @let banner = getBannerForIndex(i);\r
        @if (banner) {\r
          <div class="py-5 mb-8 w-full">\r
            <div class="w-full">\r
              <a \r
                [href]="banner.link || '#'" \r
                [target]="banner.link?.startsWith('http') ? '_blank' : '_self'"\r
                class="banner-link block w-full overflow-hidden rounded-xl px-4 md:px-8 lg:px-12 group">\r
                <div class="banner-image-wrapper relative overflow-hidden rounded-xl">\r
                  <img \r
                    [src]="getBannerImageUrl(banner.imageUrl)" \r
                    [alt]="banner.title"\r
                    class="banner-image w-full h-auto object-contain transition-transform duration-500"\r
                    loading="lazy"\r
                    (error)="$event.target.src='assets/images/placeholder.jpg'" />\r
                  <div class="banner-overlay absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500"></div>\r
                </div>\r
              </a>\r
            </div>\r
          </div>\r
        }\r
      }\r
    }\r
  </div>\r
}\r
\r
`, styles: ["/* src/app/components/pages/home/categories-products-section/categories-products-section.css */\n.scrollbar-hide {\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.scrollbar-hide::-webkit-scrollbar {\n  display: none;\n}\n[id^=carousel-] {\n  scroll-behavior: smooth;\n}\n[id^=carousel-] > div {\n  flex-shrink: 0;\n  width: 180px;\n  max-width: 180px;\n  min-width: 180px;\n}\n@media (min-width: 768px) {\n  [id^=carousel-] > div {\n    width: 260px;\n    max-width: 260px;\n    min-width: 260px;\n  }\n}\n.carousel-wrapper {\n  position: relative;\n}\n@media (max-width: 767px) {\n  .carousel-wrapper {\n    overflow-x: auto;\n    overflow-y: hidden;\n    -webkit-overflow-scrolling: touch;\n    scroll-snap-type: x mandatory;\n    scrollbar-width: none;\n    -ms-overflow-style: none;\n    touch-action: pan-x pan-y pinch-zoom;\n    width: 100%;\n    position: relative;\n  }\n  .carousel-wrapper::-webkit-scrollbar {\n    display: none;\n  }\n  .carousel-content {\n    display: flex;\n    scroll-behavior: smooth;\n    width: max-content;\n    min-width: 100%;\n    transform: none !important;\n    transition: none !important;\n  }\n  .carousel-content > div {\n    scroll-snap-align: start;\n    flex-shrink: 0;\n  }\n  .carousel-content app-product-card {\n    pointer-events: auto;\n    touch-action: manipulation;\n  }\n}\n@media (min-width: 768px) {\n  .carousel-wrapper {\n    overflow: hidden;\n  }\n  [id^=carousel-] {\n    display: flex;\n    will-change: transform;\n    touch-action: pan-y;\n  }\n}\n[id^=banner-carousel-] {\n  scroll-behavior: smooth;\n}\n[id^=banner-carousel-] > div {\n  flex-shrink: 0;\n  width: 100%;\n  min-width: 100%;\n}\n.banner-link {\n  transition: all 0.3s ease;\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n@media (min-width: 768px) {\n  .banner-link {\n    padding-left: 2rem;\n    padding-right: 2rem;\n  }\n}\n@media (min-width: 1024px) {\n  .banner-link {\n    padding-left: 3rem;\n    padding-right: 3rem;\n  }\n}\n.banner-image-wrapper .banner-image {\n  height: auto;\n  width: 100%;\n  object-fit: contain;\n}\n.banner-link:hover {\n  transform: translateY(-4px);\n}\n.banner-image-wrapper {\n  position: relative;\n  overflow: hidden;\n}\n.banner-image {\n  transition: transform 0.5s ease, filter 0.5s ease;\n}\n.banner-link:hover .banner-image {\n  transform: scale(1.05);\n  filter: brightness(1.05);\n}\n.banner-overlay {\n  transition: background-color 0.5s ease;\n  pointer-events: none;\n}\n@media (min-width: 768px) {\n  .scrollbar-hide:hover {\n    scrollbar-width: thin;\n  }\n  .scrollbar-hide:hover::-webkit-scrollbar {\n    display: block;\n    height: 6px;\n  }\n  .scrollbar-hide:hover::-webkit-scrollbar-track {\n    background: #f1f1f1;\n    border-radius: 10px;\n  }\n  .scrollbar-hide:hover::-webkit-scrollbar-thumb {\n    background: var(--accent);\n    border-radius: 10px;\n  }\n}\n/*# sourceMappingURL=categories-products-section.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassDebugInfo(CategoriesProductsSection, { className: "CategoriesProductsSection", filePath: "src/app/components/pages/home/categories-products-section/categories-products-section.ts", lineNumber: 14 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Fcategories-products-section%2Fcategories-products-section.ts%40CategoriesProductsSection";
  function CategoriesProductsSection_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i08.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i08.\u0275\u0275replaceMetadata(CategoriesProductsSection, m.default, [i08, i12], [CommonModule2, RouterLink2, ProductCard, Component7], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && CategoriesProductsSection_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && CategoriesProductsSection_HmrLoad(d.timestamp)));
})();

// src/app/components/pages/home/home.ts
import * as i09 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var Home = class _Home {
  homeServ = inject7(HomeServ);
  categories = signal6([], __spreadValues({}, ngDevMode ? { debugName: "categories" } : {}));
  // Load categories for the categories-section component
  homeData = this.homeServ.getHomeData().subscribe((res) => {
    this.categories.set(res.categories);
  });
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ i09.\u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], decls: 16, vars: 0, consts: [[1, "container", "px-3", "mx-auto", "my-10", "md:my-16"], [1, "bg-gradient-to-r", "from-[var(--primary)]", "via-[var(--neutral)]", "to-[var(--primary)]", "rounded-xl", "md:rounded-2xl", "p-6", "md:p-8", "text-white", "text-center", "shadow-2xl", "border-2", "border-[var(--accent)]/30", "transition-all", "duration-500", "hover:shadow-3xl", "transform", "hover:scale-[1.02]", 2, "transition-timing-function", "var(--ease-smooth)", "box-shadow", "0 20px 50px var(--shadow-xl)"], [1, "fas", "fa-magic", "text-4xl", "md:text-5xl", "text-[var(--highlight)]", "mb-4", "animate-bounce", 2, "animation", "bounce 2s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite"], [1, "text-2xl", "md:text-3xl", "font-bold", "mb-3"], [1, "mb-6", "text-white/90"], ["routerLink", "/recommendation", 1, "inline-block", "bg-[var(--accent)]", "hover:bg-[var(--highlight)]", "text-white", "px-8", "py-3", "rounded-lg", "font-semibold", "transform", "hover:scale-110", "shadow-lg", "hover:shadow-2xl", 2, "transition", "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)"], [1, "fas", "fa-arrow-right", "ml-2"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      i09.\u0275\u0275element(0, "app-banner")(1, "app-categories-section")(2, "app-categories-products-section");
      i09.\u0275\u0275elementStart(3, "div", 0)(4, "div", 1);
      i09.\u0275\u0275element(5, "i", 2);
      i09.\u0275\u0275elementStart(6, "h2", 3);
      i09.\u0275\u0275text(7, "Get Personalized Product Recommendations");
      i09.\u0275\u0275elementEnd();
      i09.\u0275\u0275elementStart(8, "p", 4);
      i09.\u0275\u0275text(9, "Tell us about your skin type and concerns, and we'll recommend the perfect products for you!");
      i09.\u0275\u0275elementEnd();
      i09.\u0275\u0275elementStart(10, "a", 5);
      i09.\u0275\u0275text(11, " Get Recommendations ");
      i09.\u0275\u0275element(12, "i", 6);
      i09.\u0275\u0275elementEnd()()();
      i09.\u0275\u0275element(13, "app-hero-banner")(14, "br")(15, "app-feature-section");
    }
  }, dependencies: [
    HeroBanner,
    FeatureSection,
    Branches,
    Banner,
    CategoriesSection,
    CategoriesProductsSection,
    RouterLink3
  ], styles: ["\n\n/*# sourceMappingURL=home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassMetadata(Home, [{
    type: Component8,
    args: [{ selector: "app-home", imports: [
      HeroBanner,
      FeatureSection,
      Branches,
      Banner,
      CategoriesSection,
      CategoriesProductsSection,
      RouterLink3
    ], template: `  <!-- Main Slider (Hero Banner) -->\r
  <app-banner />\r
  \r
  <!-- Branches Section -->\r
  <!-- <app-branches /> -->\r
  \r
  <!-- Categories Links Section -->\r
  <app-categories-section />\r
  \r
  <!-- Categories with Products and Middle Banners Section (Mixed Layout) -->\r
  <app-categories-products-section />\r
  \r
  <!-- Get Personalized Product Recommendations Section -->\r
  <div class="container px-3 mx-auto my-10 md:my-16">\r
    <div class="bg-gradient-to-r from-[var(--primary)] via-[var(--neutral)] to-[var(--primary)] rounded-xl md:rounded-2xl p-6 md:p-8 text-white text-center shadow-2xl border-2 border-[var(--accent)]/30 transition-all duration-500 hover:shadow-3xl transform hover:scale-[1.02]" style="transition-timing-function: var(--ease-smooth); box-shadow: 0 20px 50px var(--shadow-xl);">\r
      <i class="fas fa-magic text-4xl md:text-5xl text-[var(--highlight)] mb-4 animate-bounce" style="animation: bounce 2s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;"></i>\r
      <h2 class="text-2xl md:text-3xl font-bold mb-3">Get Personalized Product Recommendations</h2>\r
      <p class="mb-6 text-white/90">Tell us about your skin type and concerns, and we'll recommend the perfect products for you!</p>\r
      <a routerLink="/recommendation" class="inline-block bg-[var(--accent)] hover:bg-[var(--highlight)] text-white px-8 py-3 rounded-lg font-semibold transform hover:scale-110 shadow-lg hover:shadow-2xl" style="transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);">\r
        Get Recommendations <i class="fas fa-arrow-right ml-2"></i>\r
      </a>\r
    </div>\r
  </div>\r
\r
  <!-- Additional Sections (Optional - can be removed if not needed) -->\r
  <app-hero-banner />\r
  <br />\r
  <app-feature-section />\r
`, styles: ["/* src/app/components/pages/home/home.css */\n/*# sourceMappingURL=home.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/app/components/pages/home/home.ts", lineNumber: 26 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fhome%2Fhome.ts%40Home";
  function Home_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i09.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i09.\u0275\u0275replaceMetadata(Home, m.default, [i09], [HeroBanner, FeatureSection, Branches, Banner, CategoriesSection, CategoriesProductsSection, RouterLink3, Component8], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Home_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Home_HmrLoad(d.timestamp)));
})();

// src/app/guards/admin.guard.ts
import { inject as inject8 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { Router as Router2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
var ROLE_CLAIM_KEYS = [
  "role",
  "roles",
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role",
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/roles"
];
function parseToken(token) {
  if (!token.includes(".")) {
    return null;
  }
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(atob(base64).split("").map((c) => "%".concat(("00" + c.charCodeAt(0).toString(16)).slice(-2))).join(""));
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Failed to parse JWT token payload", error);
    return null;
  }
}
function hasAdminRole(token) {
  if (!token) {
    return false;
  }
  const payload = parseToken(token);
  if (!payload) {
    return false;
  }
  let roles = [];
  for (const key of ROLE_CLAIM_KEYS) {
    const value = payload[key];
    if (!value) {
      continue;
    }
    if (Array.isArray(value)) {
      roles = value;
      break;
    }
    if (typeof value === "string") {
      roles = value.split(",").map((role) => role.trim());
      break;
    }
  }
  return roles.some((role) => role?.toLowerCase() === "admin");
}
var adminGuard = (_route, state) => {
  const router = inject8(Router2);
  const token = localStorage.getItem("token");
  if (!token) {
    router.navigate(["/login"], {
      queryParams: { returnUrl: state.url }
    });
    return false;
  }
  const isAdmin = hasAdminRole(token);
  if (!isAdmin) {
    router.navigate(["/home"]);
    return false;
  }
  return true;
};

// src/app/components/pages/not-found/not-found.ts
import { Component as Component9 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { RouterLink as RouterLink4 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import * as i010 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var NotFound = class _NotFound {
  static \u0275fac = function NotFound_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotFound)();
  };
  static \u0275cmp = /* @__PURE__ */ i010.\u0275\u0275defineComponent({ type: _NotFound, selectors: [["app-not-found"]], decls: 11, vars: 0, consts: [[1, "grid", "min-h-full", "place-items-center", "bg-white", "px-6", "py-24", "sm:py-32", "lg:px-8"], [1, "text-center"], [1, "text-base", "font-semibold", "text-rock-blue"], [1, "mt-4", "text-5xl", "font-semibold", "tracking-tight", "text-balance", "text-gray-900", "sm:text-7xl"], [1, "mt-6", "text-lg", "font-medium", "text-pretty", "text-gray-500", "sm:text-xl/8"], [1, "mt-10", "flex", "items-center", "justify-center", "gap-x-6"], ["href", "#", 1, "rounded-md", "bg-rock-blue", "px-3.5", "py-2.5", "text-sm", "font-semibold", "text-white", "shadow-xs", "hover:bg-light-blue", "hover:text-black", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-rockbg-rock-blue", "cursor-pointer"]], template: function NotFound_Template(rf, ctx) {
    if (rf & 1) {
      i010.\u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "p", 2);
      i010.\u0275\u0275text(3, "404");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(4, "h1", 3);
      i010.\u0275\u0275text(5, "Page not found");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(6, "p", 4);
      i010.\u0275\u0275text(7, "Sorry, we couldn\u2019t find the page you\u2019re looking for.");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(8, "div", 5)(9, "a", 6);
      i010.\u0275\u0275text(10, "Go back home");
      i010.\u0275\u0275elementEnd()()()();
    }
  }, dependencies: [RouterLink4], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i010.\u0275setClassMetadata(NotFound, [{
    type: Component9,
    args: [{ selector: "app-not-found", imports: [RouterLink4], template: '<main class="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">\r\n  <div class="text-center">\r\n    <p class="text-base font-semibold text-rock-blue">404</p>\r\n    <h1 class="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">Page not found</h1>\r\n    <p class="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">Sorry, we couldn\u2019t find the page you\u2019re\r\n      looking for.</p>\r\n    <div class="mt-10 flex items-center justify-center gap-x-6">\r\n      <a href="#"\r\n        class="rounded-md bg-rock-blue px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-light-blue hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rockbg-rock-blue cursor-pointer">Go\r\n        back home</a>\r\n\r\n    </div>\r\n  </div>\r\n</main>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i010.\u0275setClassDebugInfo(NotFound, { className: "NotFound", filePath: "src/app/components/pages/not-found/not-found.ts", lineNumber: 10 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fpages%2Fnot-found%2Fnot-found.ts%40NotFound";
  function NotFound_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i010.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i010.\u0275\u0275replaceMetadata(NotFound, m.default, [i010], [RouterLink4, Component9], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && NotFound_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && NotFound_HmrLoad(d.timestamp)));
})();

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full"
  },
  { path: "home", component: Home },
  { path: "product-details/:id", component: SingleProduct },
  // Legacy route - keep for backward compatibility
  { path: "singleproduct/:id", component: SingleProduct },
  {
    path: "login",
    loadComponent: () => import("/chunk-HKJH65MV.js").then((m) => m.Login)
  },
  {
    path: "about",
    loadComponent: () => import("/chunk-USBWP6H5.js").then((m) => m.About)
  },
  {
    path: "contact",
    loadComponent: () => import("/chunk-MO7R3P3A.js").then((m) => m.Contact)
  },
  {
    path: "cart",
    loadComponent: () => import("/chunk-R4IPEQAB.js").then((m) => m.CartComponent)
  },
  {
    path: "favorite",
    loadComponent: () => import("/chunk-3C63HMK5.js").then((m) => m.FavouritesComponent)
  },
  {
    path: "checkout",
    loadComponent: () => import("/chunk-SD2LW5AV.js").then((m) => m.CheckoutComponent)
  },
  {
    path: "profile",
    loadComponent: () => import("/chunk-RKGLUGAW.js").then((m) => m.ProfileComponent)
  },
  {
    path: "register",
    loadComponent: () => import("/chunk-M4DA3SZY.js").then((m) => m.Register)
  },
  {
    path: "recommendation",
    loadComponent: () => import("/chunk-HCFUBOFE.js").then((m) => m.RecommendationComponent)
  },
  {
    path: "admin/products",
    loadComponent: () => import("/chunk-6EMSTIU2.js").then((m) => m.AdminProductsComponent),
    canActivate: [adminGuard]
  },
  {
    path: "admin/dashboard",
    loadComponent: () => import("/chunk-R6YLKFBD.js").then((m) => m.AdminDashboardComponent),
    canActivate: [adminGuard]
  },
  {
    path: "admin/banners",
    loadComponent: () => import("/chunk-6BIT7FOR.js").then((m) => m.AdminBannersComponent),
    canActivate: [adminGuard]
  },
  {
    path: "admin/orders",
    loadComponent: () => import("/chunk-RMGGED7R.js").then((m) => m.AdminOrdersComponent),
    canActivate: [adminGuard]
  },
  {
    path: "OperationTeamDashboard",
    redirectTo: "/admin/orders",
    pathMatch: "full"
  },
  {
    path: "products",
    loadComponent: () => import("/chunk-PERMZHWM.js").then((m) => m.ProductsComponent)
  },
  {
    path: "category/:id",
    loadComponent: () => import("/chunk-UXQU5JMK.js").then((m) => m.CategoryDetailsComponent)
  },
  {
    path: "**",
    component: NotFound
  }
];

// src/app/app.config.ts
import { provideHttpClient } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common_http.js?v=0a9511d4";
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient()
  ]
};

// src/app/app.ts
import { Component as Component13, signal as signal10, inject as inject11 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { RouterOutlet } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";

// src/app/shared/footer/footer.ts
import { Component as Component10 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i011 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var Footer = class _Footer {
  static \u0275fac = function Footer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Footer)();
  };
  static \u0275cmp = /* @__PURE__ */ i011.\u0275\u0275defineComponent({ type: _Footer, selectors: [["app-footer"]], decls: 45, vars: 0, consts: [[1, "bg-gradient-to-br", "from-[var(--primary)]", "to-[var(--neutral)]", "dark:bg-[var(--bg-primary)]", "dark:border-t", "dark:border-[var(--border-color)]", "text-white", "dark:text-[var(--text-primary)]", "py-10", "md:py-12", "mt-auto", "transition-all", "duration-500", 2, "transition-timing-function", "var(--ease-smooth)"], [1, "container", "mx-auto", "px-4"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-4", "gap-8", "mb-8"], [1, "text-xl", "font-bold", "mb-4", "text-[var(--highlight)]", "dark:text-[var(--accent)]"], [1, "text-white/90", "dark:text-[var(--text-secondary)]"], [1, "space-y-3"], [1, "flex", "items-center", "gap-2", "text-white/90", "dark:text-[var(--text-secondary)]", "hover:text-[var(--highlight)]", "dark:hover:text-[var(--accent)]", "transition-colors", "duration-200"], [1, "fas", "fa-envelope", "w-4", "text-[var(--accent)]"], [1, "fas", "fa-phone", "w-4", "text-[var(--accent)]"], [1, "space-y-2"], ["routerLink", "/about", 1, "block", "text-white/90", "dark:text-[var(--text-secondary)]", "hover:text-[var(--highlight)]", "dark:hover:text-[var(--accent)]", "transition-colors", "duration-200", "hover:translate-x-1", "inline-block"], [1, "fas", "fa-chevron-right", "text-xs", "mr-2", "text-[var(--accent)]"], ["routerLink", "/contact", 1, "block", "text-white/90", "dark:text-[var(--text-secondary)]", "hover:text-[var(--highlight)]", "dark:hover:text-[var(--accent)]", "transition-colors", "duration-200", "hover:translate-x-1", "inline-block"], [1, "text-white/90", "dark:text-[var(--text-secondary)]", "mb-4"], [1, "flex", "gap-3"], ["href", "#", "title", "Facebook", 1, "w-10", "h-10", "bg-white/10", "dark:bg-[var(--bg-secondary)]", "hover:bg-[var(--accent)]", "text-white", "dark:text-[var(--text-primary)]", "rounded-full", "flex", "items-center", "justify-center", "transition-all", "duration-300", "hover:scale-110", "hover:rotate-5", "border", "border-white/20", "dark:border-[var(--border-color)]"], [1, "fab", "fa-facebook-f", "text-sm"], ["href", "#", "title", "Instagram", 1, "w-10", "h-10", "bg-white/10", "dark:bg-[var(--bg-secondary)]", "hover:bg-[var(--accent)]", "text-white", "dark:text-[var(--text-primary)]", "rounded-full", "flex", "items-center", "justify-center", "transition-all", "duration-300", "hover:scale-110", "hover:rotate-5", "border", "border-white/20", "dark:border-[var(--border-color)]"], [1, "fab", "fa-instagram", "text-sm"], ["href", "#", "title", "Twitter", 1, "w-10", "h-10", "bg-white/10", "dark:bg-[var(--bg-secondary)]", "hover:bg-[var(--accent)]", "text-white", "dark:text-[var(--text-primary)]", "rounded-full", "flex", "items-center", "justify-center", "transition-all", "duration-300", "hover:scale-110", "hover:rotate-5", "border", "border-white/20", "dark:border-[var(--border-color)]"], [1, "fab", "fa-twitter", "text-sm"], ["href", "#", "title", "LinkedIn", 1, "w-10", "h-10", "bg-white/10", "dark:bg-[var(--bg-secondary)]", "hover:bg-[var(--accent)]", "text-white", "dark:text-[var(--text-primary)]", "rounded-full", "flex", "items-center", "justify-center", "transition-all", "duration-300", "hover:scale-110", "hover:rotate-5", "border", "border-white/20", "dark:border-[var(--border-color)]"], [1, "fab", "fa-linkedin-in", "text-sm"], [1, "border-t", "border-white/20", "dark:border-[var(--border-color)]", "pt-6", "text-center"], [1, "text-white/80", "dark:text-[var(--text-secondary)]"]], template: function Footer_Template(rf, ctx) {
    if (rf & 1) {
      i011.\u0275\u0275domElementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h4", 3);
      i011.\u0275\u0275text(5, "Care Zone");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(6, "p", 4);
      i011.\u0275\u0275text(7, "Your trusted healthcare partner.");
      i011.\u0275\u0275domElementEnd()();
      i011.\u0275\u0275domElementStart(8, "div")(9, "h4", 3);
      i011.\u0275\u0275text(10, "Contact Us");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(11, "div", 5)(12, "p", 6);
      i011.\u0275\u0275domElement(13, "i", 7);
      i011.\u0275\u0275text(14, " info@carezone.com ");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(15, "p", 6);
      i011.\u0275\u0275domElement(16, "i", 8);
      i011.\u0275\u0275text(17, " +1 234 567 890 ");
      i011.\u0275\u0275domElementEnd()()();
      i011.\u0275\u0275domElementStart(18, "div")(19, "h4", 3);
      i011.\u0275\u0275text(20, "Quick Links");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(21, "div", 9)(22, "a", 10);
      i011.\u0275\u0275domElement(23, "i", 11);
      i011.\u0275\u0275text(24, "About Us ");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(25, "a", 12);
      i011.\u0275\u0275domElement(26, "i", 11);
      i011.\u0275\u0275text(27, "Contact ");
      i011.\u0275\u0275domElementEnd()()();
      i011.\u0275\u0275domElementStart(28, "div")(29, "h4", 3);
      i011.\u0275\u0275text(30, "Follow Us");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(31, "p", 13);
      i011.\u0275\u0275text(32, "Stay connected with us");
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(33, "div", 14)(34, "a", 15);
      i011.\u0275\u0275domElement(35, "i", 16);
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(36, "a", 17);
      i011.\u0275\u0275domElement(37, "i", 18);
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(38, "a", 19);
      i011.\u0275\u0275domElement(39, "i", 20);
      i011.\u0275\u0275domElementEnd();
      i011.\u0275\u0275domElementStart(40, "a", 21);
      i011.\u0275\u0275domElement(41, "i", 22);
      i011.\u0275\u0275domElementEnd()()()();
      i011.\u0275\u0275domElementStart(42, "div", 23)(43, "p", 24);
      i011.\u0275\u0275text(44, "\xA9 2024 Care Zone. All rights reserved.");
      i011.\u0275\u0275domElementEnd()()()();
    }
  }, styles: ["\n\nhtml.dark[_ngcontent-%COMP%]   footer[_ngcontent-%COMP%] {\n  background: var(--bg-overlay) !important;\n  background-image: none !important;\n}\n/*# sourceMappingURL=footer.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i011.\u0275setClassMetadata(Footer, [{
    type: Component10,
    args: [{ selector: "app-footer", imports: [], template: '<footer class="bg-gradient-to-br from-[var(--primary)] to-[var(--neutral)] dark:bg-[var(--bg-primary)] dark:border-t dark:border-[var(--border-color)] text-white dark:text-[var(--text-primary)] py-10 md:py-12 mt-auto transition-all duration-500" style="transition-timing-function: var(--ease-smooth);">\r\n  <div class="container mx-auto px-4">\r\n    \r\n    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">\r\n      \r\n      <div>\r\n        <h4 class="text-xl font-bold mb-4 text-[var(--highlight)] dark:text-[var(--accent)]">Care Zone</h4>\r\n        <p class="text-white/90 dark:text-[var(--text-secondary)]">Your trusted healthcare partner.</p>\r\n      </div>\r\n\r\n      <div>\r\n        <h4 class="text-xl font-bold mb-4 text-[var(--highlight)] dark:text-[var(--accent)]">Contact Us</h4>\r\n        <div class="space-y-3">\r\n          <p class="flex items-center gap-2 text-white/90 dark:text-[var(--text-secondary)] hover:text-[var(--highlight)] dark:hover:text-[var(--accent)] transition-colors duration-200">\r\n            <i class="fas fa-envelope w-4 text-[var(--accent)]"></i>\r\n            info@carezone.com\r\n          </p>\r\n          <p class="flex items-center gap-2 text-white/90 dark:text-[var(--text-secondary)] hover:text-[var(--highlight)] dark:hover:text-[var(--accent)] transition-colors duration-200">\r\n            <i class="fas fa-phone w-4 text-[var(--accent)]"></i>\r\n            +1 234 567 890\r\n          </p>\r\n        </div>\r\n      </div>\r\n\r\n      <div>\r\n        <h4 class="text-xl font-bold mb-4 text-[var(--highlight)] dark:text-[var(--accent)]">Quick Links</h4>\r\n        <div class="space-y-2">\r\n          <a routerLink="/about" class="block text-white/90 dark:text-[var(--text-secondary)] hover:text-[var(--highlight)] dark:hover:text-[var(--accent)] transition-colors duration-200 hover:translate-x-1 inline-block">\r\n            <i class="fas fa-chevron-right text-xs mr-2 text-[var(--accent)]"></i>About Us\r\n          </a>\r\n          <a routerLink="/contact" class="block text-white/90 dark:text-[var(--text-secondary)] hover:text-[var(--highlight)] dark:hover:text-[var(--accent)] transition-colors duration-200 hover:translate-x-1 inline-block">\r\n            <i class="fas fa-chevron-right text-xs mr-2 text-[var(--accent)]"></i>Contact\r\n          </a>\r\n        </div>\r\n      </div>\r\n\r\n      <div>\r\n        <h4 class="text-xl font-bold mb-4 text-[var(--highlight)] dark:text-[var(--accent)]">Follow Us</h4>\r\n        <p class="text-white/90 dark:text-[var(--text-secondary)] mb-4">Stay connected with us</p>\r\n        <div class="flex gap-3">\r\n          <a href="#" class="w-10 h-10 bg-white/10 dark:bg-[var(--bg-secondary)] hover:bg-[var(--accent)] text-white dark:text-[var(--text-primary)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-5 border border-white/20 dark:border-[var(--border-color)]" title="Facebook">\r\n            <i class="fab fa-facebook-f text-sm"></i>\r\n          </a>\r\n          <a href="#" class="w-10 h-10 bg-white/10 dark:bg-[var(--bg-secondary)] hover:bg-[var(--accent)] text-white dark:text-[var(--text-primary)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-5 border border-white/20 dark:border-[var(--border-color)]" title="Instagram">\r\n            <i class="fab fa-instagram text-sm"></i>\r\n          </a>\r\n          <a href="#" class="w-10 h-10 bg-white/10 dark:bg-[var(--bg-secondary)] hover:bg-[var(--accent)] text-white dark:text-[var(--text-primary)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-5 border border-white/20 dark:border-[var(--border-color)]" title="Twitter">\r\n            <i class="fab fa-twitter text-sm"></i>\r\n          </a>\r\n          <a href="#" class="w-10 h-10 bg-white/10 dark:bg-[var(--bg-secondary)] hover:bg-[var(--accent)] text-white dark:text-[var(--text-primary)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-5 border border-white/20 dark:border-[var(--border-color)]" title="LinkedIn">\r\n            <i class="fab fa-linkedin-in text-sm"></i>\r\n          </a>\r\n          \r\n        </div>\r\n      </div>\r\n\r\n    </div>\r\n\r\n    <div class="border-t border-white/20 dark:border-[var(--border-color)] pt-6 text-center">\r\n      <p class="text-white/80 dark:text-[var(--text-secondary)]">&copy; 2024 Care Zone. All rights reserved.</p>\r\n    </div>\r\n\r\n  </div>\r\n</footer>', styles: ["/* src/app/shared/footer/footer.css */\nhtml.dark footer {\n  background: var(--bg-overlay) !important;\n  background-image: none !important;\n}\n/*# sourceMappingURL=footer.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i011.\u0275setClassDebugInfo(Footer, { className: "Footer", filePath: "src/app/shared/footer/footer.ts", lineNumber: 9 });
})();
(() => {
  const id = "src%2Fapp%2Fshared%2Ffooter%2Ffooter.ts%40Footer";
  function Footer_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i011.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i011.\u0275\u0275replaceMetadata(Footer, m.default, [i011], [Component10], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Footer_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Footer_HmrLoad(d.timestamp)));
})();

// src/app/shared/nav/nav.ts
import { Component as Component12, inject as inject10, signal as signal9, computed as computed2, ViewChild } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { RouterLink as RouterLink6 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import { NgClass as NgClass5 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";

// src/app/services/theme.service.ts
import { Injectable as Injectable2, signal as signal7, effect } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i012 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var ThemeService = class _ThemeService {
  THEME_KEY = "carezone-theme";
  isDarkMode = signal7(this.getInitialTheme(), __spreadValues({}, ngDevMode ? { debugName: "isDarkMode" } : {}));
  constructor() {
    this.applyTheme(this.isDarkMode());
    effect(() => {
      this.applyTheme(this.isDarkMode());
      this.saveTheme(this.isDarkMode());
    });
  }
  getInitialTheme() {
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    if (savedTheme !== null) {
      return savedTheme === "dark";
    }
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  }
  saveTheme(isDark) {
    localStorage.setItem(this.THEME_KEY, isDark ? "dark" : "light");
  }
  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
  }
  setTheme(isDark) {
    this.isDarkMode.set(isDark);
  }
  applyTheme(isDark) {
    if (typeof document !== "undefined") {
      const html = document.documentElement;
      if (isDark) {
        html.classList.add("dark");
      } else {
        html.classList.remove("dark");
      }
    }
  }
  static \u0275fac = function ThemeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeService)();
  };
  static \u0275prov = /* @__PURE__ */ i012.\u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i012.\u0275setClassMetadata(ThemeService, [{
    type: Injectable2,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/shared/search-modal/search-modal.ts
import { Component as Component11, inject as inject9, signal as signal8 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import { CommonModule as CommonModule3, CurrencyPipe as CurrencyPipe3 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";
import { FormsModule as FormsModule2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_forms.js?v=0a9511d4";
import { Router as Router3, RouterLink as RouterLink5 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
import { debounceTime, distinctUntilChanged, Subject, switchMap, of as of2 } from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/rxjs.js?v=0a9511d4";
import * as i013 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i13 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_common.js?v=0a9511d4";
import * as i22 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_forms.js?v=0a9511d4";
var _forTrack03 = ($index, $item) => $item.id;
function SearchModal_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i013.\u0275\u0275getCurrentView();
    i013.\u0275\u0275elementStart(0, "button", 15);
    i013.\u0275\u0275listener("click", function SearchModal_Conditional_0_Conditional_10_Template_button_click_0_listener() {
      i013.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i013.\u0275\u0275nextContext(2);
      ctx_r1.searchTerm.set("");
      ctx_r1.searchResults.set([]);
      return i013.\u0275\u0275resetView(ctx_r1.hasSearched.set(false));
    });
    i013.\u0275\u0275element(1, "i", 6);
    i013.\u0275\u0275elementEnd();
  }
}
function SearchModal_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    i013.\u0275\u0275elementStart(0, "div", 11);
    i013.\u0275\u0275element(1, "i", 16);
    i013.\u0275\u0275elementStart(2, "p", 17);
    i013.\u0275\u0275text(3, "Searching...");
    i013.\u0275\u0275elementEnd()();
  }
}
function SearchModal_Conditional_0_Conditional_12_For_9_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i013.\u0275\u0275elementStart(0, "span", 34);
    i013.\u0275\u0275text(1);
    i013.\u0275\u0275pipe(2, "currency");
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(3, "span", 35);
    i013.\u0275\u0275text(4);
    i013.\u0275\u0275pipe(5, "currency");
    i013.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r6 = i013.\u0275\u0275nextContext().$implicit;
    i013.\u0275\u0275advance();
    i013.\u0275\u0275textInterpolate(i013.\u0275\u0275pipeBind3(2, 2, product_r6.discountPrice, "EGP", "symbol"));
    i013.\u0275\u0275advance(3);
    i013.\u0275\u0275textInterpolate(i013.\u0275\u0275pipeBind3(5, 6, product_r6.price, "EGP", "symbol"));
  }
}
function SearchModal_Conditional_0_Conditional_12_For_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    i013.\u0275\u0275elementStart(0, "span", 31);
    i013.\u0275\u0275text(1);
    i013.\u0275\u0275pipe(2, "currency");
    i013.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r6 = i013.\u0275\u0275nextContext().$implicit;
    i013.\u0275\u0275advance();
    i013.\u0275\u0275textInterpolate(i013.\u0275\u0275pipeBind3(2, 1, product_r6.price, "EGP", "symbol"));
  }
}
function SearchModal_Conditional_0_Conditional_12_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i013.\u0275\u0275getCurrentView();
    i013.\u0275\u0275elementStart(0, "div", 24);
    i013.\u0275\u0275listener("click", function SearchModal_Conditional_0_Conditional_12_For_9_Template_div_click_0_listener() {
      const product_r6 = i013.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = i013.\u0275\u0275nextContext(3);
      return i013.\u0275\u0275resetView(ctx_r1.viewProduct(product_r6.id));
    });
    i013.\u0275\u0275elementStart(1, "div", 25);
    i013.\u0275\u0275element(2, "img", 26);
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(3, "div", 27)(4, "h3", 28);
    i013.\u0275\u0275text(5);
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(6, "p", 29);
    i013.\u0275\u0275text(7);
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(8, "div", 30);
    i013.\u0275\u0275conditionalCreate(9, SearchModal_Conditional_0_Conditional_12_For_9_Conditional_9_Template, 6, 10)(10, SearchModal_Conditional_0_Conditional_12_For_9_Conditional_10_Template, 3, 5, "span", 31);
    i013.\u0275\u0275elementEnd()();
    i013.\u0275\u0275elementStart(11, "div", 32);
    i013.\u0275\u0275element(12, "i", 33);
    i013.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const product_r6 = ctx.$implicit;
    i013.\u0275\u0275advance(2);
    i013.\u0275\u0275property("src", product_r6.imageUrl || "/assets/placeholder.png", i013.\u0275\u0275sanitizeUrl)("alt", product_r6.name);
    i013.\u0275\u0275advance(3);
    i013.\u0275\u0275textInterpolate(product_r6.name);
    i013.\u0275\u0275advance(2);
    i013.\u0275\u0275textInterpolate(product_r6.description || "No description available");
    i013.\u0275\u0275advance(2);
    i013.\u0275\u0275conditional(product_r6.discountPrice ? 9 : 10);
  }
}
function SearchModal_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i013.\u0275\u0275getCurrentView();
    i013.\u0275\u0275elementStart(0, "div", 12)(1, "div", 18)(2, "p", 19);
    i013.\u0275\u0275text(3);
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(4, "button", 20);
    i013.\u0275\u0275listener("click", function SearchModal_Conditional_0_Conditional_12_Template_button_click_4_listener() {
      i013.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i013.\u0275\u0275nextContext(2);
      return i013.\u0275\u0275resetView(ctx_r1.viewAllResults());
    });
    i013.\u0275\u0275text(5, " View All ");
    i013.\u0275\u0275element(6, "i", 21);
    i013.\u0275\u0275elementEnd()();
    i013.\u0275\u0275elementStart(7, "div", 22);
    i013.\u0275\u0275repeaterCreate(8, SearchModal_Conditional_0_Conditional_12_For_9_Template, 13, 5, "div", 23, _forTrack03);
    i013.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i013.\u0275\u0275nextContext(2);
    i013.\u0275\u0275advance(3);
    i013.\u0275\u0275textInterpolate1(" Found ", ctx_r1.searchResults().length, " result(s) ");
    i013.\u0275\u0275advance(5);
    i013.\u0275\u0275repeater(ctx_r1.searchResults());
  }
}
function SearchModal_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i013.\u0275\u0275elementStart(0, "div", 13);
    i013.\u0275\u0275element(1, "i", 36);
    i013.\u0275\u0275elementStart(2, "p", 37);
    i013.\u0275\u0275text(3, "No products found");
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(4, "p", 38);
    i013.\u0275\u0275text(5, "Try searching with different keywords");
    i013.\u0275\u0275elementEnd()();
  }
}
function SearchModal_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    i013.\u0275\u0275elementStart(0, "div", 14);
    i013.\u0275\u0275element(1, "i", 39);
    i013.\u0275\u0275elementStart(2, "p", 19);
    i013.\u0275\u0275text(3, "Start typing to search for products");
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(4, "p", 38);
    i013.\u0275\u0275text(5, "Enter at least 2 characters");
    i013.\u0275\u0275elementEnd()();
  }
}
function SearchModal_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i013.\u0275\u0275getCurrentView();
    i013.\u0275\u0275elementStart(0, "div", 1);
    i013.\u0275\u0275listener("click", function SearchModal_Conditional_0_Template_div_click_0_listener() {
      i013.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i013.\u0275\u0275nextContext();
      return i013.\u0275\u0275resetView(ctx_r1.closeModal());
    });
    i013.\u0275\u0275elementStart(1, "div", 2);
    i013.\u0275\u0275listener("click", function SearchModal_Conditional_0_Template_div_click_1_listener($event) {
      i013.\u0275\u0275restoreView(_r1);
      return i013.\u0275\u0275resetView($event.stopPropagation());
    });
    i013.\u0275\u0275elementStart(2, "div", 3)(3, "h2", 4);
    i013.\u0275\u0275text(4, "Search Products");
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275elementStart(5, "button", 5);
    i013.\u0275\u0275listener("click", function SearchModal_Conditional_0_Template_button_click_5_listener() {
      i013.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i013.\u0275\u0275nextContext();
      return i013.\u0275\u0275resetView(ctx_r1.closeModal());
    });
    i013.\u0275\u0275element(6, "i", 6);
    i013.\u0275\u0275elementEnd()();
    i013.\u0275\u0275elementStart(7, "div", 7);
    i013.\u0275\u0275element(8, "i", 8);
    i013.\u0275\u0275elementStart(9, "input", 9);
    i013.\u0275\u0275listener("input", function SearchModal_Conditional_0_Template_input_input_9_listener($event) {
      i013.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i013.\u0275\u0275nextContext();
      return i013.\u0275\u0275resetView(ctx_r1.onSearchInput($event));
    })("keyup.enter", function SearchModal_Conditional_0_Template_input_keyup_enter_9_listener() {
      i013.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i013.\u0275\u0275nextContext();
      return i013.\u0275\u0275resetView(ctx_r1.onSearchSubmit());
    });
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275conditionalCreate(10, SearchModal_Conditional_0_Conditional_10_Template, 2, 0, "button", 10);
    i013.\u0275\u0275elementEnd();
    i013.\u0275\u0275conditionalCreate(11, SearchModal_Conditional_0_Conditional_11_Template, 4, 0, "div", 11);
    i013.\u0275\u0275conditionalCreate(12, SearchModal_Conditional_0_Conditional_12_Template, 10, 1, "div", 12);
    i013.\u0275\u0275conditionalCreate(13, SearchModal_Conditional_0_Conditional_13_Template, 6, 0, "div", 13);
    i013.\u0275\u0275conditionalCreate(14, SearchModal_Conditional_0_Conditional_14_Template, 6, 0, "div", 14);
    i013.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i013.\u0275\u0275nextContext();
    i013.\u0275\u0275advance(9);
    i013.\u0275\u0275property("value", ctx_r1.searchTerm());
    i013.\u0275\u0275advance();
    i013.\u0275\u0275conditional(ctx_r1.searchTerm().length > 0 ? 10 : -1);
    i013.\u0275\u0275advance();
    i013.\u0275\u0275conditional(ctx_r1.isLoading() ? 11 : -1);
    i013.\u0275\u0275advance();
    i013.\u0275\u0275conditional(!ctx_r1.isLoading() && ctx_r1.hasSearched() && ctx_r1.searchResults().length > 0 ? 12 : -1);
    i013.\u0275\u0275advance();
    i013.\u0275\u0275conditional(!ctx_r1.isLoading() && ctx_r1.hasSearched() && ctx_r1.searchResults().length === 0 && ctx_r1.searchTerm().length >= 2 ? 13 : -1);
    i013.\u0275\u0275advance();
    i013.\u0275\u0275conditional(!ctx_r1.hasSearched() && ctx_r1.searchTerm().length < 2 ? 14 : -1);
  }
}
var SearchModal = class _SearchModal {
  productServ = inject9(ProductServ);
  router = inject9(Router3);
  isOpen = signal8(false, __spreadValues({}, ngDevMode ? { debugName: "isOpen" } : {}));
  searchTerm = signal8("", __spreadValues({}, ngDevMode ? { debugName: "searchTerm" } : {}));
  searchResults = signal8([], __spreadValues({}, ngDevMode ? { debugName: "searchResults" } : {}));
  isLoading = signal8(false, __spreadValues({}, ngDevMode ? { debugName: "isLoading" } : {}));
  hasSearched = signal8(false, __spreadValues({}, ngDevMode ? { debugName: "hasSearched" } : {}));
  searchSubject = new Subject();
  constructor() {
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged(), switchMap((term) => {
      if (!term || term.trim().length < 2) {
        this.searchResults.set([]);
        this.hasSearched.set(false);
        return of2([]);
      }
      this.isLoading.set(true);
      this.hasSearched.set(true);
      return this.productServ.searchProducts(term);
    })).subscribe({
      next: (results) => {
        this.searchResults.set(results);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error("Search error:", error);
        this.searchResults.set([]);
        this.isLoading.set(false);
      }
    });
  }
  openModal() {
    this.isOpen.set(true);
    setTimeout(() => {
      const input = document.querySelector(".search-input");
      if (input)
        input.focus();
    }, 100);
  }
  closeModal() {
    this.isOpen.set(false);
    this.searchTerm.set("");
    this.searchResults.set([]);
    this.hasSearched.set(false);
  }
  onSearchInput(event) {
    const value = event.target.value;
    this.searchTerm.set(value);
    this.searchSubject.next(value);
  }
  onSearchSubmit() {
    const term = this.searchTerm().trim();
    if (term.length >= 2) {
      this.closeModal();
      this.router.navigate(["/products"], {
        queryParams: { search: term }
      });
    }
  }
  viewProduct(productId) {
    this.closeModal();
    this.router.navigate(["/product-details", productId]);
  }
  viewAllResults() {
    const term = this.searchTerm().trim();
    if (term.length >= 2) {
      this.closeModal();
      this.router.navigate(["/products"], {
        queryParams: { search: term }
      });
    }
  }
  static \u0275fac = function SearchModal_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchModal)();
  };
  static \u0275cmp = /* @__PURE__ */ i013.\u0275\u0275defineComponent({ type: _SearchModal, selectors: [["app-search-modal"]], decls: 1, vars: 1, consts: [[1, "search-modal-overlay"], [1, "search-modal-overlay", 3, "click"], [1, "search-modal-container", 3, "click"], [1, "search-modal-header"], [1, "text-xl", "md:text-2xl", "font-bold", "text-[var(--text-primary)]"], ["aria-label", "Close search", 1, "close-btn", 3, "click"], [1, "fas", "fa-times"], [1, "search-input-container"], [1, "fas", "fa-search", "search-icon"], ["type", "text", "placeholder", "Search for products...", "autocomplete", "off", 1, "search-input", 3, "input", "keyup.enter", "value"], ["aria-label", "Clear search", 1, "clear-search-btn"], [1, "search-loading"], [1, "search-results"], [1, "no-results"], [1, "search-hint"], ["aria-label", "Clear search", 1, "clear-search-btn", 3, "click"], [1, "fas", "fa-spinner", "fa-spin", "text-[var(--accent)]", "text-2xl"], [1, "text-[var(--text-secondary)]", "mt-2"], [1, "results-header"], [1, "text-[var(--text-secondary)]"], [1, "view-all-btn", 3, "click"], [1, "fas", "fa-arrow-right", "ml-1"], [1, "results-list"], [1, "result-item"], [1, "result-item", 3, "click"], [1, "result-image"], [1, "product-image", 3, "src", "alt"], [1, "result-info"], [1, "result-name"], [1, "result-description"], [1, "result-price"], [1, "price-current"], [1, "result-arrow"], [1, "fas", "fa-chevron-right"], [1, "price-discounted"], [1, "price-original"], [1, "fas", "fa-search", "text-[var(--text-muted)]", "text-4xl", "mb-4"], [1, "text-[var(--text-secondary)]", "text-lg"], [1, "text-[var(--text-muted)]", "text-sm", "mt-2"], [1, "fas", "fa-lightbulb", "text-[var(--accent)]", "text-3xl", "mb-4"]], template: function SearchModal_Template(rf, ctx) {
    if (rf & 1) {
      i013.\u0275\u0275conditionalCreate(0, SearchModal_Conditional_0_Template, 15, 6, "div", 0);
    }
    if (rf & 2) {
      i013.\u0275\u0275conditional(ctx.isOpen() ? 0 : -1);
    }
  }, dependencies: [CommonModule3, i13.NgClass, i13.NgComponentOutlet, i13.NgForOf, i13.NgIf, i13.NgTemplateOutlet, i13.NgStyle, i13.NgSwitch, i13.NgSwitchCase, i13.NgSwitchDefault, i13.NgPlural, i13.NgPluralCase, FormsModule2, i22.\u0275NgNoValidate, i22.NgSelectOption, i22.\u0275NgSelectMultipleOption, i22.DefaultValueAccessor, i22.NumberValueAccessor, i22.RangeValueAccessor, i22.CheckboxControlValueAccessor, i22.SelectControlValueAccessor, i22.SelectMultipleControlValueAccessor, i22.RadioControlValueAccessor, i22.NgControlStatus, i22.NgControlStatusGroup, i22.RequiredValidator, i22.MinLengthValidator, i22.MaxLengthValidator, i22.PatternValidator, i22.CheckboxRequiredValidator, i22.EmailValidator, i22.MinValidator, i22.MaxValidator, i22.NgModel, i22.NgModelGroup, i22.NgForm, RouterLink5, i13.AsyncPipe, i13.UpperCasePipe, i13.LowerCasePipe, i13.JsonPipe, i13.SlicePipe, i13.DecimalPipe, i13.PercentPipe, i13.TitleCasePipe, i13.CurrencyPipe, i13.DatePipe, i13.I18nPluralPipe, i13.I18nSelectPipe, i13.KeyValuePipe], styles: ["\n\n.search-modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.6);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding-top: 10vh;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.search-modal-container[_ngcontent-%COMP%] {\n  background: var(--bg-card);\n  border-radius: 20px;\n  width: 90%;\n  max-width: 600px;\n  max-height: 80vh;\n  box-shadow: 0 20px 60px var(--shadow-xl);\n  border: 2px solid var(--border-color);\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_slideDown 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  overflow: hidden;\n}\n.search-modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.5rem;\n  border-bottom: 2px solid var(--border-color);\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--text-secondary);\n  font-size: 1.5rem;\n  cursor: pointer;\n  padding: 0.5rem;\n  border-radius: 50%;\n  width: 40px;\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-secondary);\n  color: var(--accent);\n  transform: rotate(90deg);\n}\n.search-input-container[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 1.5rem;\n  border-bottom: 2px solid var(--border-color);\n}\n.search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 2rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 1.2rem;\n}\n.search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1rem 3rem 1rem 3.5rem;\n  border: 2px solid var(--border-color);\n  border-radius: 12px;\n  font-size: 1rem;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(209, 165, 87, 0.1);\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-muted);\n}\n.clear-search-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 2.5rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: transparent;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 0.5rem;\n  border-radius: 50%;\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.clear-search-btn[_ngcontent-%COMP%]:hover {\n  background: var(--bg-secondary);\n  color: var(--accent);\n  transform: scale(1.1);\n}\n.search-loading[_ngcontent-%COMP%], \n.search-hint[_ngcontent-%COMP%], \n.no-results[_ngcontent-%COMP%] {\n  padding: 3rem 1.5rem;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 200px;\n}\n.search-results[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 1rem;\n}\n.results-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  padding: 0 0.5rem;\n}\n.view-all-btn[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.view-all-btn[_ngcontent-%COMP%]:hover {\n  background: var(--accent);\n  transform: translateX(5px);\n}\n.results-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.result-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  background: var(--bg-primary);\n  border: 2px solid var(--border-color);\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.result-item[_ngcontent-%COMP%]:hover {\n  background: var(--bg-secondary);\n  border-color: var(--accent);\n  transform: translateX(5px);\n  box-shadow: 0 4px 12px var(--shadow-md);\n}\n.result-image[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  border-radius: 8px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--bg-secondary);\n}\n.product-image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.result-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.result-name[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin-bottom: 0.25rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.result-description[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--text-secondary);\n  margin-bottom: 0.5rem;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.result-price[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.price-current[_ngcontent-%COMP%], \n.price-discounted[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--accent);\n}\n.price-original[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--text-muted);\n  text-decoration: line-through;\n}\n.result-arrow[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 1.2rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.result-item[_ngcontent-%COMP%]:hover   .result-arrow[_ngcontent-%COMP%] {\n  color: var(--accent);\n  transform: translateX(5px);\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-50px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.search-results[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 8px;\n}\n.search-results[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: var(--bg-secondary);\n  border-radius: 4px;\n}\n.search-results[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--neutral);\n  border-radius: 4px;\n}\n.search-results[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: var(--accent);\n}\n@media (max-width: 640px) {\n  .search-modal-container[_ngcontent-%COMP%] {\n    width: 95%;\n    max-height: 90vh;\n    border-radius: 16px;\n  }\n  .search-modal-header[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .search-input-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .result-item[_ngcontent-%COMP%] {\n    padding: 0.75rem;\n  }\n  .result-image[_ngcontent-%COMP%] {\n    width: 50px;\n    height: 50px;\n  }\n}\n/*# sourceMappingURL=search-modal.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i013.\u0275setClassMetadata(SearchModal, [{
    type: Component11,
    args: [{ selector: "app-search-modal", standalone: true, imports: [CommonModule3, FormsModule2, RouterLink5, CurrencyPipe3], template: `@if (isOpen()) {\r
  <div class="search-modal-overlay" (click)="closeModal()">\r
    <div class="search-modal-container" (click)="$event.stopPropagation()">\r
      <!-- Header -->\r
      <div class="search-modal-header">\r
        <h2 class="text-xl md:text-2xl font-bold text-[var(--text-primary)]">Search Products</h2>\r
        <button \r
          (click)="closeModal()" \r
          class="close-btn"\r
          aria-label="Close search">\r
          <i class="fas fa-times"></i>\r
        </button>\r
      </div>\r
\r
      <!-- Search Input -->\r
      <div class="search-input-container">\r
        <i class="fas fa-search search-icon"></i>\r
        <input\r
          type="text"\r
          [value]="searchTerm()"\r
          (input)="onSearchInput($event)"\r
          (keyup.enter)="onSearchSubmit()"\r
          placeholder="Search for products..."\r
          class="search-input"\r
          autocomplete="off"\r
        />\r
        @if (searchTerm().length > 0) {\r
          <button \r
            (click)="searchTerm.set(''); searchResults.set([]); hasSearched.set(false);" \r
            class="clear-search-btn"\r
            aria-label="Clear search">\r
            <i class="fas fa-times"></i>\r
          </button>\r
        }\r
      </div>\r
\r
      <!-- Loading State -->\r
      @if (isLoading()) {\r
        <div class="search-loading">\r
          <i class="fas fa-spinner fa-spin text-[var(--accent)] text-2xl"></i>\r
          <p class="text-[var(--text-secondary)] mt-2">Searching...</p>\r
        </div>\r
      }\r
\r
      <!-- Search Results -->\r
      @if (!isLoading() && hasSearched() && searchResults().length > 0) {\r
        <div class="search-results">\r
          <div class="results-header">\r
            <p class="text-[var(--text-secondary)]">\r
              Found {{ searchResults().length }} result(s)\r
            </p>\r
            <button \r
              (click)="viewAllResults()" \r
              class="view-all-btn">\r
              View All <i class="fas fa-arrow-right ml-1"></i>\r
            </button>\r
          </div>\r
          \r
          <div class="results-list">\r
            @for (product of searchResults(); track product.id) {\r
              <div \r
                class="result-item"\r
                (click)="viewProduct(product.id)">\r
                <div class="result-image">\r
                  <img \r
                    [src]="product.imageUrl || '/assets/placeholder.png'" \r
                    [alt]="product.name"\r
                    class="product-image"\r
                  />\r
                </div>\r
                <div class="result-info">\r
                  <h3 class="result-name">{{ product.name }}</h3>\r
                  <p class="result-description">{{ product.description || 'No description available' }}</p>\r
                  <div class="result-price">\r
                    @if (product.discountPrice) {\r
                      <span class="price-discounted">{{ product.discountPrice | currency:'EGP':'symbol' }}</span>\r
                      <span class="price-original">{{ product.price | currency:'EGP':'symbol' }}</span>\r
                    } @else {\r
                      <span class="price-current">{{ product.price | currency:'EGP':'symbol' }}</span>\r
                    }\r
                  </div>\r
                </div>\r
                <div class="result-arrow">\r
                  <i class="fas fa-chevron-right"></i>\r
                </div>\r
              </div>\r
            }\r
          </div>\r
        </div>\r
      }\r
\r
      <!-- No Results -->\r
      @if (!isLoading() && hasSearched() && searchResults().length === 0 && searchTerm().length >= 2) {\r
        <div class="no-results">\r
          <i class="fas fa-search text-[var(--text-muted)] text-4xl mb-4"></i>\r
          <p class="text-[var(--text-secondary)] text-lg">No products found</p>\r
          <p class="text-[var(--text-muted)] text-sm mt-2">Try searching with different keywords</p>\r
        </div>\r
      }\r
\r
      <!-- Initial State -->\r
      @if (!hasSearched() && searchTerm().length < 2) {\r
        <div class="search-hint">\r
          <i class="fas fa-lightbulb text-[var(--accent)] text-3xl mb-4"></i>\r
          <p class="text-[var(--text-secondary)]">Start typing to search for products</p>\r
          <p class="text-[var(--text-muted)] text-sm mt-2">Enter at least 2 characters</p>\r
        </div>\r
      }\r
    </div>\r
  </div>\r
}\r
\r
`, styles: ["/* src/app/shared/search-modal/search-modal.css */\n.search-modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.6);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding-top: 10vh;\n  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.search-modal-container {\n  background: var(--bg-card);\n  border-radius: 20px;\n  width: 90%;\n  max-width: 600px;\n  max-height: 80vh;\n  box-shadow: 0 20px 60px var(--shadow-xl);\n  border: 2px solid var(--border-color);\n  display: flex;\n  flex-direction: column;\n  animation: slideDown 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  overflow: hidden;\n}\n.search-modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.5rem;\n  border-bottom: 2px solid var(--border-color);\n}\n.close-btn {\n  background: transparent;\n  border: none;\n  color: var(--text-secondary);\n  font-size: 1.5rem;\n  cursor: pointer;\n  padding: 0.5rem;\n  border-radius: 50%;\n  width: 40px;\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.close-btn:hover {\n  background: var(--bg-secondary);\n  color: var(--accent);\n  transform: rotate(90deg);\n}\n.search-input-container {\n  position: relative;\n  padding: 1.5rem;\n  border-bottom: 2px solid var(--border-color);\n}\n.search-icon {\n  position: absolute;\n  left: 2rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--text-muted);\n  font-size: 1.2rem;\n}\n.search-input {\n  width: 100%;\n  padding: 1rem 3rem 1rem 3.5rem;\n  border: 2px solid var(--border-color);\n  border-radius: 12px;\n  font-size: 1rem;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.search-input:focus {\n  outline: none;\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(209, 165, 87, 0.1);\n}\n.search-input::placeholder {\n  color: var(--text-muted);\n}\n.clear-search-btn {\n  position: absolute;\n  right: 2.5rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: transparent;\n  border: none;\n  color: var(--text-muted);\n  cursor: pointer;\n  padding: 0.5rem;\n  border-radius: 50%;\n  width: 30px;\n  height: 30px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.clear-search-btn:hover {\n  background: var(--bg-secondary);\n  color: var(--accent);\n  transform: scale(1.1);\n}\n.search-loading,\n.search-hint,\n.no-results {\n  padding: 3rem 1.5rem;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 200px;\n}\n.search-results {\n  flex: 1;\n  overflow-y: auto;\n  padding: 1rem;\n}\n.results-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  padding: 0 0.5rem;\n}\n.view-all-btn {\n  background: var(--primary);\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.view-all-btn:hover {\n  background: var(--accent);\n  transform: translateX(5px);\n}\n.results-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.result-item {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  background: var(--bg-primary);\n  border: 2px solid var(--border-color);\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.result-item:hover {\n  background: var(--bg-secondary);\n  border-color: var(--accent);\n  transform: translateX(5px);\n  box-shadow: 0 4px 12px var(--shadow-md);\n}\n.result-image {\n  width: 60px;\n  height: 60px;\n  border-radius: 8px;\n  overflow: hidden;\n  flex-shrink: 0;\n  background: var(--bg-secondary);\n}\n.product-image {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.result-info {\n  flex: 1;\n  min-width: 0;\n}\n.result-name {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin-bottom: 0.25rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.result-description {\n  font-size: 0.85rem;\n  color: var(--text-secondary);\n  margin-bottom: 0.5rem;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.result-price {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.price-current,\n.price-discounted {\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--accent);\n}\n.price-original {\n  font-size: 0.85rem;\n  color: var(--text-muted);\n  text-decoration: line-through;\n}\n.result-arrow {\n  color: var(--text-muted);\n  font-size: 1.2rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.result-item:hover .result-arrow {\n  color: var(--accent);\n  transform: translateX(5px);\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-50px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.search-results::-webkit-scrollbar {\n  width: 8px;\n}\n.search-results::-webkit-scrollbar-track {\n  background: var(--bg-secondary);\n  border-radius: 4px;\n}\n.search-results::-webkit-scrollbar-thumb {\n  background: var(--neutral);\n  border-radius: 4px;\n}\n.search-results::-webkit-scrollbar-thumb:hover {\n  background: var(--accent);\n}\n@media (max-width: 640px) {\n  .search-modal-container {\n    width: 95%;\n    max-height: 90vh;\n    border-radius: 16px;\n  }\n  .search-modal-header {\n    padding: 1rem;\n  }\n  .search-input-container {\n    padding: 1rem;\n  }\n  .result-item {\n    padding: 0.75rem;\n  }\n  .result-image {\n    width: 50px;\n    height: 50px;\n  }\n}\n/*# sourceMappingURL=search-modal.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i013.\u0275setClassDebugInfo(SearchModal, { className: "SearchModal", filePath: "src/app/shared/search-modal/search-modal.ts", lineNumber: 16 });
})();
(() => {
  const id = "src%2Fapp%2Fshared%2Fsearch-modal%2Fsearch-modal.ts%40SearchModal";
  function SearchModal_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i013.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i013.\u0275\u0275replaceMetadata(SearchModal, m.default, [i013, i13, i22], [CommonModule3, FormsModule2, RouterLink5, Component11, CurrencyPipe3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && SearchModal_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && SearchModal_HmrLoad(d.timestamp)));
})();

// src/app/shared/nav/nav.ts
import * as i014 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
import * as i14 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_router.js?v=0a9511d4";
var _c04 = () => ["/about"];
var _c1 = () => ["/contact"];
var _c2 = () => ["/recommendation"];
var _c3 = () => ["/cart"];
var _c4 = () => ["/favorite"];
var _c5 = () => ["/profile"];
var _c6 = (a0) => ["/category", a0];
function Nav_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i014.\u0275\u0275getCurrentView();
    i014.\u0275\u0275elementStart(0, "li")(1, "a", 39);
    i014.\u0275\u0275listener("click", function Nav_Conditional_17_For_2_Template_a_click_1_listener() {
      i014.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i014.\u0275\u0275nextContext(2);
      return i014.\u0275\u0275resetView(ctx_r1.openToggle());
    });
    i014.\u0275\u0275text(2);
    i014.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i014.\u0275\u0275advance();
    i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction1(2, _c6, item_r3.id));
    i014.\u0275\u0275advance();
    i014.\u0275\u0275textInterpolate(item_r3.name);
  }
}
function Nav_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    i014.\u0275\u0275elementStart(0, "ul", 13);
    i014.\u0275\u0275repeaterCreate(1, Nav_Conditional_17_For_2_Template, 3, 4, "li", null, i014.\u0275\u0275repeaterTrackByIndex);
    i014.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i014.\u0275\u0275nextContext();
    i014.\u0275\u0275advance();
    i014.\u0275\u0275repeater(ctx_r1.categories());
  }
}
function Nav_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    i014.\u0275\u0275elementStart(0, "span", 22);
    i014.\u0275\u0275text(1);
    i014.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i014.\u0275\u0275nextContext();
    i014.\u0275\u0275advance();
    i014.\u0275\u0275textInterpolate1(" ", ctx_r1.cartserv.cartcount(), " ");
  }
}
function Nav_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    i014.\u0275\u0275elementStart(0, "span", 25);
    i014.\u0275\u0275text(1);
    i014.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i014.\u0275\u0275nextContext();
    i014.\u0275\u0275advance();
    i014.\u0275\u0275textInterpolate1(" ", ctx_r1.favserv.favCount(), " ");
  }
}
function Nav_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    i014.\u0275\u0275elementStart(0, "span", 25);
    i014.\u0275\u0275text(1);
    i014.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i014.\u0275\u0275nextContext();
    i014.\u0275\u0275advance();
    i014.\u0275\u0275textInterpolate1(" ", ctx_r1.cartserv.cartcount(), " ");
  }
}
function Nav_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    i014.\u0275\u0275elementStart(0, "span", 25);
    i014.\u0275\u0275text(1);
    i014.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i014.\u0275\u0275nextContext();
    i014.\u0275\u0275advance();
    i014.\u0275\u0275textInterpolate1(" ", ctx_r1.favserv.favCount(), " ");
  }
}
var Nav = class _Nav {
  router;
  searchModal;
  isOpenMenu = signal9(false, __spreadValues({}, ngDevMode ? { debugName: "isOpenMenu" } : {}));
  activeDropdownMenu = signal9(null, __spreadValues({}, ngDevMode ? { debugName: "activeDropdownMenu" } : {}));
  cartserv = inject10(CartServ);
  favserv = inject10(FavServ);
  homeServ = inject10(HomeServ);
  themeService = inject10(ThemeService);
  authService = inject10(Auth);
  notificationService = inject10(NotificationService);
  categories = signal9([], __spreadValues({}, ngDevMode ? { debugName: "categories" } : {}));
  // Computed signal for logo path that reacts to theme changes
  logoPath = computed2(() => this.themeService.isDarkMode() ? "/LightLogo.png" : "/assets/images/logo.png", __spreadValues({}, ngDevMode ? { debugName: "logoPath" } : {}));
  homeData = this.homeServ.getHomeData().subscribe((res) => {
    this.categories.set(res.categories);
  });
  constructor(router) {
    this.router = router;
  }
  openToggle() {
    this.isOpenMenu.set(!this.isOpenMenu());
  }
  setDropdownMenu(menu) {
    if (menu == this.activeDropdownMenu())
      this.activeDropdownMenu.set(null);
    else
      this.activeDropdownMenu.set(menu);
  }
  goToProfile() {
    this.router.navigate(["/Profile"]);
  }
  toggleTheme() {
    this.themeService.toggleTheme();
  }
  openSearch() {
    this.searchModal?.openModal();
  }
  logout() {
    this.notificationService.stopConnection();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    this.router.navigate(["/login"]);
  }
  static \u0275fac = function Nav_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Nav)(i014.\u0275\u0275directiveInject(i14.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i014.\u0275\u0275defineComponent({ type: _Nav, selectors: [["app-nav"]], viewQuery: function Nav_Query(rf, ctx) {
    if (rf & 1) {
      i014.\u0275\u0275viewQuery(SearchModal, 5);
    }
    if (rf & 2) {
      let _t;
      i014.\u0275\u0275queryRefresh(_t = i014.\u0275\u0275loadQuery()) && (ctx.searchModal = _t.first);
    }
  }, decls: 62, vars: 31, consts: [[1, "bg-[var(--bg-primary)]", "py-3", "border-b", "border-[var(--border-color)]", "shadow-[0_2px_10px_var(--shadow-md)]", "sticky", "z-50", "top-0", "backdrop-blur-sm", "transition-all", "duration-300", 2, "background-color", "var(--bg-overlay)"], [1, "container", "flex", "justify-between", "items-center", "px-3", "mx-auto"], [1, "lg:hidden", "text-xl", "text-[var(--primary)]", "hover:text-[var(--accent)]", "cursor-pointer", "transition-colors", "duration-200", 3, "click"], [1, "fa-solid", "fa-bars"], ["href", "#", "routerLink", "/", 1, "flex", "items-center"], ["alt", "CareZone Logo", 1, "h-12", "w-auto", "transition-opacity", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", 3, "src"], [1, "side-menu"], [1, "lg:hidden", "close-menu-btn", "cursor-pointer", "text-xl", "hover:opacity-70", 3, "click"], [1, "fa-solid", "fa-xmark"], [1, "lg:flex", "lg:gap-3", "mt-5", "lg:mt-0"], ["routerLink", "/", 1, "text-[var(--text-primary)]", "py-2", "px-3", "inline-block", "cursor-pointer", "hover:bg-[var(--bg-secondary)]", "hover:text-[var(--accent)]", "w-full", "max-w-52", "rounded-lg", "lg:hover:bg-transparent", "lg:hover:text-[var(--accent)]", "transition-all", "duration-300", "font-medium", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click"], ["role", "button", 1, "text-[var(--text-secondary)]", "py-2", "px-3", "inline-block", "cursor-pointer", "hover:bg-[var(--bg-secondary)]", "hover:text-[var(--accent)]", "w-full", "max-w-52", "rounded-lg", "lg:hover:bg-transparent", "lg:hover:text-[var(--accent)]", "transition-all", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click"], [1, "fa-solid", "fa-caret-down"], [1, "lg:absolute", "p-3", "lg:bg-[var(--bg-card)]", "lg:border-2", "lg:border-[var(--border-color)]", "lg:rounded-xl", "z-50", "shadow-xl", 2, "box-shadow", "0 10px 25px var(--shadow-lg)"], [1, "text-[var(--text-secondary)]", "py-2", "px-3", "inline-block", "cursor-pointer", "hover:bg-[var(--bg-secondary)]", "hover:text-[var(--accent)]", "w-full", "max-w-52", "rounded-lg", "lg:hover:bg-transparent", "lg:hover:text-[var(--accent)]", "transition-all", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click", "routerLink"], [1, "w-full", "flex", "flex-row", "justify-start", "items-center", "gap-1", "lg:hidden", "absolute", "bottom-5", "pl-3", "pr-5", "left-0", "text-lg"], [1, "flex-shrink-0", "px-3", "py-2", "cursor-pointer", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "rounded-lg", "hover:bg-white/10", 3, "click"], [1, "fa-solid", 3, "ngClass"], ["title", "Search", 1, "flex-shrink-0", "px-3", "py-2", "cursor-pointer", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "click"], [1, "fa-solid", "fa-magnifying-glass"], ["title", "Cart", 1, "flex-shrink-0", "px-3", "py-2", "cursor-pointer", "relative", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "click", "routerLink"], [1, "fa-solid", "fa-cart-shopping"], [1, "absolute", "-top-2", "-right-2", "bg-[var(--accent)]", "text-white", "text-xs", "w-5", "h-5", "flex", "items-center", "justify-center", "rounded-full", "font-bold", "shadow-md", "animate-pulse"], ["title", "Favorites", 1, "flex-shrink-0", "px-3", "py-2", "cursor-pointer", "relative", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "click", "routerLink"], [1, "fa-solid", "fa-heart"], [1, "absolute", "-top-2", "-right-2", "bg-[var(--accent)]", "text-white", "text-[10px]", "w-5", "h-5", "flex", "items-center", "justify-center", "rounded-full", "font-bold", "shadow-md", "animate-pulse"], ["title", "Profile", 1, "flex-shrink-0", "px-2", "py-2", "cursor-pointer", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "click", "routerLink"], [1, "fa-solid", "fa-user"], ["title", "Logout", 1, "flex-shrink-0", "px-2", "py-2", "cursor-pointer", "text-red-500", "hover:text-red-600", "transition-all", "duration-300", "hover:scale-110", 3, "click"], [1, "fa-solid", "fa-right-from-bracket"], [1, "hidden", "lg:flex", "gap-2", "items-center"], [1, "px-3", "py-2", "cursor-pointer", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "rounded-lg", "hover:bg-[var(--bg-secondary)]", "relative", "group", 3, "click"], [1, "absolute", "-bottom-8", "left-1/2", "transform", "-translate-x-1/2", "bg-[var(--primary)]", "text-white", "text-xs", "px-2", "py-1", "rounded", "opacity-0", "group-hover:opacity-100", "transition-opacity", "duration-300", "whitespace-nowrap"], ["title", "Search", 1, "px-2", "cursor-pointer", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "click"], ["title", "Cart", 1, "px-2", "cursor-pointer", "relative", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "routerLink"], ["title", "Favorites", 1, "px-2", "cursor-pointer", "relative", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "routerLink"], ["title", "Profile", 1, "px-2", "cursor-pointer", "text-[var(--neutral)]", "hover:text-[var(--accent)]", "transition-all", "duration-300", "hover:scale-110", 3, "routerLink"], ["title", "Logout", 1, "px-2", "cursor-pointer", "text-red-500", "hover:text-red-600", "transition-all", "duration-300", "hover:scale-110", "relative", "group", 3, "click"], [1, "absolute", "-bottom-8", "left-1/2", "transform", "-translate-x-1/2", "bg-red-500", "text-white", "text-xs", "px-2", "py-1", "rounded", "opacity-0", "group-hover:opacity-100", "transition-opacity", "duration-300", "whitespace-nowrap"], [1, "text-[var(--text-secondary)]", "py-2", "px-3", "inline-block", "lg:hover:bg-[var(--bg-secondary)]", "lg:hover:text-[var(--accent)]", "w-full", "hover:bg-[var(--bg-secondary)]", "hover:text-[var(--accent)]", "max-w-52", "rounded-lg", "transition-all", "duration-300", 2, "transition-timing-function", "var(--ease-smooth)", 3, "click", "routerLink"]], template: function Nav_Template(rf, ctx) {
    if (rf & 1) {
      i014.\u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "button", 2);
      i014.\u0275\u0275listener("click", function Nav_Template_button_click_2_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275element(3, "i", 3);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(4, "a", 4);
      i014.\u0275\u0275element(5, "img", 5);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(6, "div", 6)(7, "button", 7);
      i014.\u0275\u0275listener("click", function Nav_Template_button_click_7_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275element(8, "i", 8);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(9, "ul", 9)(10, "li")(11, "a", 10);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_11_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275text(12, "Home");
      i014.\u0275\u0275elementEnd()();
      i014.\u0275\u0275elementStart(13, "li")(14, "a", 11);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_14_listener() {
        return ctx.setDropdownMenu("cat");
      });
      i014.\u0275\u0275text(15, " Categories ");
      i014.\u0275\u0275element(16, "i", 12);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275conditionalCreate(17, Nav_Conditional_17_Template, 3, 0, "ul", 13);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(18, "li")(19, "a", 14);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_19_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275text(20, "About");
      i014.\u0275\u0275elementEnd()();
      i014.\u0275\u0275elementStart(21, "li")(22, "a", 14);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_22_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275text(23, "Contact Us");
      i014.\u0275\u0275elementEnd()();
      i014.\u0275\u0275elementStart(24, "li")(25, "a", 14);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_25_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275text(26, "Get Recommendations");
      i014.\u0275\u0275elementEnd()()();
      i014.\u0275\u0275elementStart(27, "div", 15)(28, "button", 16);
      i014.\u0275\u0275listener("click", function Nav_Template_button_click_28_listener() {
        return ctx.toggleTheme();
      });
      i014.\u0275\u0275element(29, "i", 17);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(30, "a", 18);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_30_listener() {
        return ctx.openSearch();
      });
      i014.\u0275\u0275element(31, "i", 19);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(32, "a", 20);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_32_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275elementStart(33, "i", 21);
      i014.\u0275\u0275conditionalCreate(34, Nav_Conditional_34_Template, 2, 1, "span", 22);
      i014.\u0275\u0275elementEnd()();
      i014.\u0275\u0275elementStart(35, "a", 23);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_35_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275element(36, "i", 24);
      i014.\u0275\u0275conditionalCreate(37, Nav_Conditional_37_Template, 2, 1, "span", 25);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(38, "a", 26);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_38_listener() {
        return ctx.openToggle();
      });
      i014.\u0275\u0275element(39, "i", 27);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(40, "button", 28);
      i014.\u0275\u0275listener("click", function Nav_Template_button_click_40_listener() {
        return ctx.logout();
      });
      i014.\u0275\u0275element(41, "i", 29);
      i014.\u0275\u0275elementEnd()()();
      i014.\u0275\u0275elementStart(42, "div", 30)(43, "button", 31);
      i014.\u0275\u0275listener("click", function Nav_Template_button_click_43_listener() {
        return ctx.toggleTheme();
      });
      i014.\u0275\u0275element(44, "i", 17);
      i014.\u0275\u0275elementStart(45, "span", 32);
      i014.\u0275\u0275text(46);
      i014.\u0275\u0275elementEnd()();
      i014.\u0275\u0275elementStart(47, "a", 33);
      i014.\u0275\u0275listener("click", function Nav_Template_a_click_47_listener() {
        return ctx.openSearch();
      });
      i014.\u0275\u0275element(48, "i", 19);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(49, "a", 34)(50, "i", 21);
      i014.\u0275\u0275conditionalCreate(51, Nav_Conditional_51_Template, 2, 1, "span", 25);
      i014.\u0275\u0275elementEnd()();
      i014.\u0275\u0275elementStart(52, "a", 35);
      i014.\u0275\u0275element(53, "i", 24);
      i014.\u0275\u0275conditionalCreate(54, Nav_Conditional_54_Template, 2, 1, "span", 25);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(55, "a", 36);
      i014.\u0275\u0275element(56, "i", 27);
      i014.\u0275\u0275elementEnd();
      i014.\u0275\u0275elementStart(57, "button", 37);
      i014.\u0275\u0275listener("click", function Nav_Template_button_click_57_listener() {
        return ctx.logout();
      });
      i014.\u0275\u0275element(58, "i", 29);
      i014.\u0275\u0275elementStart(59, "span", 38);
      i014.\u0275\u0275text(60, " Logout ");
      i014.\u0275\u0275elementEnd()()()();
      i014.\u0275\u0275element(61, "app-search-modal");
      i014.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i014.\u0275\u0275advance(5);
      i014.\u0275\u0275property("src", ctx.logoPath(), i014.\u0275\u0275sanitizeUrl);
      i014.\u0275\u0275advance();
      i014.\u0275\u0275classProp("open", ctx.isOpenMenu());
      i014.\u0275\u0275advance(11);
      i014.\u0275\u0275conditional(ctx.activeDropdownMenu() == "cat" ? 17 : -1);
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(22, _c04));
      i014.\u0275\u0275advance(3);
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(23, _c1));
      i014.\u0275\u0275advance(3);
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(24, _c2));
      i014.\u0275\u0275advance(3);
      i014.\u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to light mode" : "Switch to dark mode");
      i014.\u0275\u0275advance();
      i014.\u0275\u0275property("ngClass", ctx.themeService.isDarkMode() ? "fa-sun" : "fa-moon");
      i014.\u0275\u0275advance(3);
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(25, _c3));
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275conditional(ctx.cartserv.cartcount() != 0 ? 34 : -1);
      i014.\u0275\u0275advance();
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(26, _c4));
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275conditional(ctx.favserv.favCount() != 0 ? 37 : -1);
      i014.\u0275\u0275advance();
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(27, _c5));
      i014.\u0275\u0275advance(5);
      i014.\u0275\u0275attribute("aria-label", ctx.themeService.isDarkMode() ? "Switch to light mode" : "Switch to dark mode");
      i014.\u0275\u0275advance();
      i014.\u0275\u0275property("ngClass", ctx.themeService.isDarkMode() ? "fa-sun" : "fa-moon");
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275textInterpolate1(" ", ctx.themeService.isDarkMode() ? "Light Mode" : "Dark Mode", " ");
      i014.\u0275\u0275advance(3);
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(28, _c3));
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275conditional(ctx.cartserv.cartcount() != 0 ? 51 : -1);
      i014.\u0275\u0275advance();
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(29, _c4));
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275conditional(ctx.favserv.favCount() != 0 ? 54 : -1);
      i014.\u0275\u0275advance();
      i014.\u0275\u0275property("routerLink", i014.\u0275\u0275pureFunction0(30, _c5));
    }
  }, dependencies: [RouterLink6, NgClass5, SearchModal], styles: ["\n\n@media screen and (max-width: 1024px) {\n  .side-menu[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 0;\n    background: var(--bg-overlay);\n    -webkit-backdrop-filter: blur(20px);\n    backdrop-filter: blur(20px);\n    opacity: 0.98;\n    height: 100vh;\n    left: -100%;\n    transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);\n    padding: 20px;\n    z-index: 100;\n    min-width: 60vw;\n    max-width: 100%;\n    box-shadow: 4px 0 20px var(--shadow-xl);\n    border-right: 1px solid var(--border-color);\n    display: flex;\n    flex-direction: column;\n  }\n  .side-menu.open[_ngcontent-%COMP%] {\n    left: 0%;\n  }\n  ul[_ngcontent-%COMP%] {\n    max-height: 80vh;\n    overflow: scroll;\n  }\n  .close-menu-btn[_ngcontent-%COMP%] {\n    align-self: flex-end;\n    margin-left: auto;\n    margin-bottom: 1rem;\n  }\n  .close-menu-btn[_ngcontent-%COMP%]:hover {\n    color: var(--accent);\n    transform: scale(1.1);\n    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  .side-menu[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:last-child {\n    display: flex;\n    flex-direction: row;\n    align-items: center;\n    justify-content: flex-start;\n    flex-wrap: nowrap;\n    gap: 0.25rem;\n    width: 100%;\n  }\n  .side-menu[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:last-child    > *[_ngcontent-%COMP%] {\n    flex: 0 0 auto;\n    min-width: fit-content;\n  }\n}\n/*# sourceMappingURL=nav.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i014.\u0275setClassMetadata(Nav, [{
    type: Component12,
    args: [{ selector: "app-nav", imports: [RouterLink6, NgClass5, SearchModal], template: `<nav class="bg-[var(--bg-primary)] py-3 border-b border-[var(--border-color)] shadow-[0_2px_10px_var(--shadow-md)] sticky z-50 top-0 backdrop-blur-sm transition-all duration-300" style="background-color: var(--bg-overlay);">\r
  <div class="container flex justify-between items-center px-3 mx-auto">\r
    <button class="lg:hidden text-xl text-[var(--primary)] hover:text-[var(--accent)] cursor-pointer transition-colors duration-200" (click)="openToggle()">\r
\r
      <i class="fa-solid fa-bars"></i>\r
    </button>\r
\r
    <a class="flex items-center" href="#" routerLink="/">\r
      <img [src]="logoPath()" alt="CareZone Logo" class="h-12 w-auto transition-opacity duration-300" style="transition-timing-function: var(--ease-smooth);" />\r
    </a>\r
\r
    <div [class.open]="isOpenMenu()" class="side-menu">\r
      <button (click)="openToggle()" class="lg:hidden close-menu-btn cursor-pointer text-xl hover:opacity-70"><i\r
          class="fa-solid fa-xmark"></i></button>\r
      <ul class="lg:flex lg:gap-3 mt-5 lg:mt-0">\r
        <li>\r
          <a class="text-[var(--text-primary)] py-2 px-3 inline-block cursor-pointer hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] w-full max-w-52 rounded-lg lg:hover:bg-transparent lg:hover:text-[var(--accent)] transition-all duration-300 font-medium"\r
            routerLink="/" \r
            (click)="openToggle()"\r
            style="transition-timing-function: var(--ease-smooth);">Home</a>\r
        </li>\r
        <li>\r
          <a class="text-[var(--text-secondary)] py-2 px-3 inline-block cursor-pointer hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] w-full max-w-52 rounded-lg lg:hover:bg-transparent lg:hover:text-[var(--accent)] transition-all duration-300"\r
            (click)="setDropdownMenu('cat')" role="button" style="transition-timing-function: var(--ease-smooth);">\r
            Categories\r
            <i class="fa-solid fa-caret-down"></i>\r
          </a>\r
          @if(activeDropdownMenu() == 'cat') {\r
          <ul class="lg:absolute p-3 lg:bg-[var(--bg-card)] lg:border-2 lg:border-[var(--border-color)] lg:rounded-xl z-50 shadow-xl" style="box-shadow: 0 10px 25px var(--shadow-lg);">\r
            @for (item of categories(); track $index) {\r
            <li><a\r
                class="text-[var(--text-secondary)] py-2 px-3 inline-block lg:hover:bg-[var(--bg-secondary)] lg:hover:text-[var(--accent)] w-full hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] max-w-52 rounded-lg transition-all duration-300"\r
                [routerLink]="['/category', item.id]" \r
                (click)="openToggle()"\r
                style="transition-timing-function: var(--ease-smooth);">{{item.name}}</a>\r
            </li>\r
            }\r
\r
          </ul>\r
          }\r
        </li>\r
\r
        <li>\r
          <a class="text-[var(--text-secondary)] py-2 px-3 inline-block cursor-pointer hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] w-full max-w-52 rounded-lg lg:hover:bg-transparent lg:hover:text-[var(--accent)] transition-all duration-300"\r
            [routerLink]="['/about']" \r
            (click)="openToggle()"\r
            style="transition-timing-function: var(--ease-smooth);">About</a>\r
        </li>\r
        <li>\r
          <a class="text-[var(--text-secondary)] py-2 px-3 inline-block cursor-pointer hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] w-full max-w-52 rounded-lg lg:hover:bg-transparent lg:hover:text-[var(--accent)] transition-all duration-300"\r
            [routerLink]="['/contact']" \r
            (click)="openToggle()"\r
            style="transition-timing-function: var(--ease-smooth);">Contact Us</a>\r
        </li>\r
        <li>\r
          <a class="text-[var(--text-secondary)] py-2 px-3 inline-block cursor-pointer hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] w-full max-w-52 rounded-lg lg:hover:bg-transparent lg:hover:text-[var(--accent)] transition-all duration-300"\r
            [routerLink]="['/recommendation']" \r
            (click)="openToggle()"\r
            style="transition-timing-function: var(--ease-smooth);">Get Recommendations</a>\r
        </li>\r
      </ul>\r
      <div class="w-full flex flex-row justify-start items-center gap-1 lg:hidden absolute bottom-5 pl-3 pr-5 left-0 text-lg">\r
        <button \r
          (click)="toggleTheme()" \r
          class="flex-shrink-0 px-3 py-2 cursor-pointer text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 rounded-lg hover:bg-white/10"\r
          [attr.aria-label]="themeService.isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'">\r
          <i class="fa-solid" [ngClass]="themeService.isDarkMode() ? 'fa-sun' : 'fa-moon'"></i>\r
        </button>\r
        <a \r
          class="flex-shrink-0 px-3 py-2 cursor-pointer text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" \r
          (click)="openSearch()"\r
          title="Search">\r
          <i class="fa-solid fa-magnifying-glass"></i>\r
        </a>\r
        <a \r
          class="flex-shrink-0 px-3 py-2 cursor-pointer relative text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" \r
          [routerLink]="['/cart']"\r
          (click)="openToggle()"\r
          title="Cart">\r
          <i class="fa-solid fa-cart-shopping">\r
            @if(cartserv.cartcount() != 0){\r
            <span\r
              class="absolute -top-2 -right-2 bg-[var(--accent)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md animate-pulse">\r
              {{cartserv.cartcount()}}\r
            </span>}\r
          </i>\r
        </a>\r
        <a \r
          class="flex-shrink-0 px-3 py-2 cursor-pointer relative text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" \r
          [routerLink]="['/favorite']"\r
          (click)="openToggle()"\r
          title="Favorites">\r
          <i class="fa-solid fa-heart"></i>\r
          @if(favserv.favCount() != 0){\r
          <span\r
            class="absolute -top-2 -right-2 bg-[var(--accent)] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md animate-pulse">\r
            {{favserv.favCount()}}\r
          </span>}\r
        </a>\r
        <a \r
          class="flex-shrink-0 px-2 py-2 cursor-pointer text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" \r
          [routerLink]="['/profile']"\r
          (click)="openToggle()"\r
          title="Profile">\r
          <i class="fa-solid fa-user"></i>\r
        </a> \r
        <button \r
          (click)="logout()"\r
          class="flex-shrink-0 px-2 py-2 cursor-pointer text-red-500 hover:text-red-600 transition-all duration-300 hover:scale-110" \r
          title="Logout">\r
          <i class="fa-solid fa-right-from-bracket"></i>\r
        </button>\r
      </div>\r
    </div>\r
\r
    <div class="hidden lg:flex gap-2 items-center">\r
      <button \r
        (click)="toggleTheme()" \r
        class="px-3 py-2 cursor-pointer text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 rounded-lg hover:bg-[var(--bg-secondary)] relative group"\r
        [attr.aria-label]="themeService.isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'">\r
        <i class="fa-solid" [ngClass]="themeService.isDarkMode() ? 'fa-sun' : 'fa-moon'"></i>\r
        <span class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-[var(--primary)] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">\r
          {{ themeService.isDarkMode() ? 'Light Mode' : 'Dark Mode' }}\r
        </span>\r
      </button>\r
      <a class="px-2 cursor-pointer text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" title="Search" (click)="openSearch()"><i class="fa-solid fa-magnifying-glass"></i></a>\r
      <a class="px-2 cursor-pointer relative text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" [routerLink]="['/cart']" title="Cart"><i class="fa-solid fa-cart-shopping">\r
          @if(cartserv.cartcount() != 0){\r
          <span\r
            class="absolute -top-2 -right-2  bg-[var(--accent)] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md animate-pulse">\r
            {{cartserv.cartcount()}}\r
          </span>}\r
        </i>\r
      </a>\r
      <a class="px-2 cursor-pointer relative text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" [routerLink]="['/favorite']" title="Favorites"> <i class="fa-solid fa-heart"></i>\r
        @if(favserv.favCount() != 0){<span\r
            class="absolute -top-2 -right-2  bg-[var(--accent)] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md animate-pulse">\r
              {{favserv.favCount()}}\r
            </span>} </a>\r
      <a class="px-2 cursor-pointer text-[var(--neutral)] hover:text-[var(--accent)] transition-all duration-300 hover:scale-110" [routerLink]="['/profile']" title="Profile">\r
        <i class="fa-solid fa-user"></i>\r
      </a>\r
      <button \r
        (click)="logout()"\r
        class="px-2 cursor-pointer text-red-500 hover:text-red-600 transition-all duration-300 hover:scale-110 relative group" \r
        title="Logout">\r
        <i class="fa-solid fa-right-from-bracket"></i>\r
        <span class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">\r
          Logout\r
        </span>\r
      </button>\r
    </div>\r
  </div>\r
  <app-search-modal />\r
</nav>\r
`, styles: ["/* src/app/shared/nav/nav.css */\n@media screen and (max-width: 1024px) {\n  .side-menu {\n    position: fixed;\n    top: 0;\n    background: var(--bg-overlay);\n    -webkit-backdrop-filter: blur(20px);\n    backdrop-filter: blur(20px);\n    opacity: 0.98;\n    height: 100vh;\n    left: -100%;\n    transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);\n    padding: 20px;\n    z-index: 100;\n    min-width: 60vw;\n    max-width: 100%;\n    box-shadow: 4px 0 20px var(--shadow-xl);\n    border-right: 1px solid var(--border-color);\n    display: flex;\n    flex-direction: column;\n  }\n  .side-menu.open {\n    left: 0%;\n  }\n  ul {\n    max-height: 80vh;\n    overflow: scroll;\n  }\n  .close-menu-btn {\n    align-self: flex-end;\n    margin-left: auto;\n    margin-bottom: 1rem;\n  }\n  .close-menu-btn:hover {\n    color: var(--accent);\n    transform: scale(1.1);\n    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  }\n  .side-menu > div:last-child {\n    display: flex;\n    flex-direction: row;\n    align-items: center;\n    justify-content: flex-start;\n    flex-wrap: nowrap;\n    gap: 0.25rem;\n    width: 100%;\n  }\n  .side-menu > div:last-child > * {\n    flex: 0 0 auto;\n    min-width: fit-content;\n  }\n}\n/*# sourceMappingURL=nav.css.map */\n"] }]
  }], () => [{ type: i14.Router }], { searchModal: [{
    type: ViewChild,
    args: [SearchModal]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i014.\u0275setClassDebugInfo(Nav, { className: "Nav", filePath: "src/app/shared/nav/nav.ts", lineNumber: 19 });
})();
(() => {
  const id = "src%2Fapp%2Fshared%2Fnav%2Fnav.ts%40Nav";
  function Nav_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i014.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i014.\u0275\u0275replaceMetadata(Nav, m.default, [i014, i14], [SearchModal, RouterLink6, NgClass5, Component12, ViewChild], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Nav_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Nav_HmrLoad(d.timestamp)));
})();

// src/app/app.ts
import * as i015 from "/@fs/C:/Users/hp/Documents/GitHub/ITI-GR-Project-FrontEnd/.angular/cache/21.0.1/ITI-Front/vite/deps/@angular_core.js?v=0a9511d4";
var App = class _App {
  title = signal10("ITI-Front", __spreadValues({}, ngDevMode ? { debugName: "title" } : {}));
  themeService = inject11(ThemeService);
  notificationService = inject11(NotificationService);
  ngOnInit() {
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ i015.\u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 3, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      i015.\u0275\u0275element(0, "app-nav")(1, "router-outlet")(2, "app-footer");
    }
  }, dependencies: [RouterOutlet, Nav, Footer], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i015.\u0275setClassMetadata(App, [{
    type: Component13,
    args: [{ selector: "app-root", imports: [RouterOutlet, Nav, Footer], template: "<app-nav />\r\n<router-outlet />\r\n<app-footer />\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i015.\u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 14 });
})();
(() => {
  const id = "src%2Fapp%2Fapp.ts%40App";
  function App_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i015.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i015.\u0275\u0275replaceMetadata(App, m.default, [i015], [RouterOutlet, Nav, Footer, Component13], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && App_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && App_HmrLoad(d.timestamp)));
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9tYWluLnRzIiwic3JjL2FwcC9hcHAuY29uZmlnLnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL3NpbmdsZS1wcm9kdWN0L3NpbmdsZS1wcm9kdWN0LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL3NpbmdsZS1wcm9kdWN0L3NpbmdsZS1wcm9kdWN0Lmh0bWwiLCJzcmMvYXBwL3NlcnZpY2VzL3Jldmlldy1zZXJ2LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL2hvbWUvaG9tZS50cyIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ob21lL2hvbWUuaHRtbCIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ob21lL2hlcm8tYmFubmVyL2hlcm8tYmFubmVyLnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL2hvbWUvaGVyby1iYW5uZXIvaGVyby1iYW5uZXIuaHRtbCIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ob21lL2ZlYXR1cmUtc2VjdGlvbi9mZWF0dXJlLXNlY3Rpb24udHMiLCJzcmMvYXBwL2NvbXBvbmVudHMvcGFnZXMvaG9tZS9mZWF0dXJlLXNlY3Rpb24vZmVhdHVyZS1zZWN0aW9uLmh0bWwiLCJzcmMvYXBwL2NvbXBvbmVudHMvcGFnZXMvaG9tZS9icmFuY2hlcy9icmFuY2hlcy50cyIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ob21lL2JyYW5jaGVzL2JyYW5jaGVzLmh0bWwiLCJzcmMvYXBwL2NvbXBvbmVudHMvcGFnZXMvaG9tZS9iYW5uZXIvYmFubmVyLnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL2hvbWUvYmFubmVyL2Jhbm5lci5odG1sIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL2hvbWUvY2F0ZWdvcmllcy1zZWN0aW9uL2NhdGVnb3JpZXMtc2VjdGlvbi50cyIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ob21lL2NhdGVnb3JpZXMtc2VjdGlvbi9jYXRlZ29yaWVzLXNlY3Rpb24uaHRtbCIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ob21lL2NhdGVnb3JpZXMtcHJvZHVjdHMtc2VjdGlvbi9jYXRlZ29yaWVzLXByb2R1Y3RzLXNlY3Rpb24udHMiLCJzcmMvYXBwL2NvbXBvbmVudHMvcGFnZXMvaG9tZS9jYXRlZ29yaWVzLXByb2R1Y3RzLXNlY3Rpb24vY2F0ZWdvcmllcy1wcm9kdWN0cy1zZWN0aW9uLmh0bWwiLCJzcmMvYXBwL2d1YXJkcy9hZG1pbi5ndWFyZC50cyIsInNyYy9hcHAvY29tcG9uZW50cy9wYWdlcy9ub3QtZm91bmQvbm90LWZvdW5kLnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3BhZ2VzL25vdC1mb3VuZC9ub3QtZm91bmQuaHRtbCIsInNyYy9hcHAvYXBwLnJvdXRlcy50cyIsInNyYy9hcHAvYXBwLnRzIiwic3JjL2FwcC9hcHAuaHRtbCIsInNyYy9hcHAvc2hhcmVkL2Zvb3Rlci9mb290ZXIudHMiLCJzcmMvYXBwL3NoYXJlZC9mb290ZXIvZm9vdGVyLmh0bWwiLCJzcmMvYXBwL3NoYXJlZC9uYXYvbmF2LnRzIiwic3JjL2FwcC9zaGFyZWQvbmF2L25hdi5odG1sIiwic3JjL2FwcC9zZXJ2aWNlcy90aGVtZS5zZXJ2aWNlLnRzIiwic3JjL2FwcC9zaGFyZWQvc2VhcmNoLW1vZGFsL3NlYXJjaC1tb2RhbC50cyIsInNyYy9hcHAvc2hhcmVkL3NlYXJjaC1tb2RhbC9zZWFyY2gtbW9kYWwuaHRtbCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBib290c3RyYXBBcHBsaWNhdGlvbiB9IGZyb20gJ0Bhbmd1bGFyL3BsYXRmb3JtLWJyb3dzZXInO1xyXG5pbXBvcnQgeyBhcHBDb25maWcgfSBmcm9tICcuL2FwcC9hcHAuY29uZmlnJztcclxuaW1wb3J0IHsgQXBwIH0gZnJvbSAnLi9hcHAvYXBwJztcclxuXHJcbmJvb3RzdHJhcEFwcGxpY2F0aW9uKEFwcCwgYXBwQ29uZmlnKS5jYXRjaCgoZXJyKSA9PiBjb25zb2xlLmVycm9yKGVycikpO1xyXG4iLCJpbXBvcnQge1xyXG4gIEFwcGxpY2F0aW9uQ29uZmlnLFxyXG4gIHByb3ZpZGVCcm93c2VyR2xvYmFsRXJyb3JMaXN0ZW5lcnMsXHJcbiAgcHJvdmlkZVpvbmVsZXNzQ2hhbmdlRGV0ZWN0aW9uLFxyXG59IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBwcm92aWRlUm91dGVyIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuXHJcbmltcG9ydCB7IHJvdXRlcyB9IGZyb20gJy4vYXBwLnJvdXRlcyc7XHJcbmltcG9ydCB7IHByb3ZpZGVIdHRwQ2xpZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uL2h0dHAnO1xyXG5cclxuZXhwb3J0IGNvbnN0IGFwcENvbmZpZzogQXBwbGljYXRpb25Db25maWcgPSB7XHJcbiAgcHJvdmlkZXJzOiBbXHJcbiAgICBwcm92aWRlQnJvd3Nlckdsb2JhbEVycm9yTGlzdGVuZXJzKCksXHJcbiAgICBwcm92aWRlWm9uZWxlc3NDaGFuZ2VEZXRlY3Rpb24oKSxcclxuICAgIHByb3ZpZGVSb3V0ZXIocm91dGVzKSxcclxuICAgIHByb3ZpZGVIdHRwQ2xpZW50KCksXHJcbiAgXSxcclxufTtcclxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBjb21wdXRlZCwgZWZmZWN0LCBpbmplY3QsIE9uSW5pdCwgU2lnbmFsLCBzaWduYWwgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgQWN0aXZhdGVkUm91dGUgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xyXG5pbXBvcnQgeyBQcm9kdWN0U2VydiB9IGZyb20gJy4uLy4uLy4uL3NlcnZpY2VzL3Byb2R1Y3Qtc2Vydic7XHJcbmltcG9ydCB7IHByb2R1Y3QgfSBmcm9tICcuLi8uLi8uLi90eXBlcy9wcm9kdWN0JztcclxuaW1wb3J0IHsgTG9jYXRpb24sIENvbW1vbk1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XHJcbmltcG9ydCB7IENhcnRTZXJ2IH0gZnJvbSAnLi4vLi4vLi4vc2VydmljZXMvY2FydC1zZXJ2JztcclxuaW1wb3J0IHsgRmF2U2VydiB9IGZyb20gJy4uLy4uLy4uL3NlcnZpY2VzL2Zhdi1zZXJ2JztcclxuaW1wb3J0IHsgSG9tZVNlcnYgfSBmcm9tICcuLi8uLi8uLi9zZXJ2aWNlcy9ob21lLXNlcnYnO1xyXG5pbXBvcnQgeyBQcm9kdWN0Q2FyZCB9IGZyb20gJy4uLy4uLy4uL3NoYXJlZC9wcm9kdWN0LWNhcmQvcHJvZHVjdC1jYXJkJztcclxuaW1wb3J0IHsgUmV2aWV3U2VydiwgUmV2aWV3LCBSZXZpZXdTdGF0dXMgfSBmcm9tICcuLi8uLi8uLi9zZXJ2aWNlcy9yZXZpZXctc2Vydic7XHJcbmltcG9ydCB7IEZvcm1zTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvZm9ybXMnO1xyXG5pbXBvcnQgeyBBdXRoIH0gZnJvbSAnLi4vLi4vLi4vc2VydmljZXMvYXV0aCc7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ2FwcC1zaW5nbGUtcHJvZHVjdCcsXHJcbiAgdGVtcGxhdGVVcmw6ICcuL3NpbmdsZS1wcm9kdWN0Lmh0bWwnLFxyXG4gIHN0eWxlVXJsczogWycuL3NpbmdsZS1wcm9kdWN0LmNzcyddLFxyXG4gIGltcG9ydHM6IFtDb21tb25Nb2R1bGUsIFByb2R1Y3RDYXJkLCBGb3Jtc01vZHVsZV0sXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBTaW5nbGVQcm9kdWN0IGltcGxlbWVudHMgT25Jbml0IHtcclxuICBwcm9kdWN0SWQhOiBudW1iZXI7XHJcbiAgcHJvZHVjdFNlcnYgPSBpbmplY3QoUHJvZHVjdFNlcnYpO1xyXG4gIGNhcnRTZXJ2ID0gaW5qZWN0KENhcnRTZXJ2KTtcclxuICBmYXZTZXJ2ID0gaW5qZWN0KEZhdlNlcnYpO1xyXG4gIGhvbWVTZXJ2ID0gaW5qZWN0KEhvbWVTZXJ2KTtcclxuICBhY3RpdmVSb3V0ZSA9IGluamVjdChBY3RpdmF0ZWRSb3V0ZSk7XHJcbiAgbG9jYXRpb24gPSBpbmplY3QoTG9jYXRpb24pO1xyXG4gIHJldmlld1NlcnYgPSBpbmplY3QoUmV2aWV3U2Vydik7XHJcbiAgYXV0aCA9IGluamVjdChBdXRoKTtcclxuXHJcbiAgUHJvZHVjdEJ5SWQgPSBzaWduYWw8cHJvZHVjdCB8IG51bGw+KG51bGwpO1xyXG4gIHJldmlld3MgPSBzaWduYWw8UmV2aWV3W10+KFtdKTtcclxuICByZXZpZXdTdGF0dXMgPSBzaWduYWw8UmV2aWV3U3RhdHVzPih7IGNhblJldmlldzogZmFsc2UsIG1lc3NhZ2U6ICcnLCBpc1ZlcmlmaWVkUHVyY2hhc2U6IGZhbHNlIH0pO1xyXG4gIG5ld1JldmlldyA9IHNpZ25hbCh7IHJhdGluZzogNSwgY29tbWVudDogJycgfSk7XHJcbiAgaXNTdWJtaXR0aW5nUmV2aWV3ID0gc2lnbmFsKGZhbHNlKTtcclxuXHJcbiAgaXNMb2dnZWRJbiA9IHNpZ25hbChmYWxzZSk7XHJcbiAgZGlzY291bnQgPSBzaWduYWw8bnVtYmVyPigwKTtcclxuICBwZXJkaXNjb3VudCA9IHNpZ25hbDxudW1iZXI+KDApO1xyXG4gIHF1YW50aXR5TnVtID0gc2lnbmFsPG51bWJlcj4oMSk7XHJcbiAgcHJvZHVjdHNCeUNhdGVnb3J5OiBwcm9kdWN0W10gPSBbXTtcclxuICByZWxhdGVkUHJvZHVjdHMgPSBzaWduYWw8cHJvZHVjdFtdPihbXSk7XHJcbiAgaXNGYXYhOiBTaWduYWw8Ym9vbGVhbj47XHJcbiAgXHJcbiAgc2hvd0Rpc2NvdW50ID0gY29tcHV0ZWQoKCkgPT4ge1xyXG4gICAgY29uc3QgcHJvZHVjdCA9IHRoaXMuUHJvZHVjdEJ5SWQoKTtcclxuICAgIHJldHVybiBwcm9kdWN0ICE9PSBudWxsICYmIFxyXG4gICAgICAgICAgIHByb2R1Y3QuZGlzY291bnRQcmljZSAhPT0gdW5kZWZpbmVkICYmIFxyXG4gICAgICAgICAgIHByb2R1Y3QucHJpY2UgIT09IHVuZGVmaW5lZCAmJiBcclxuICAgICAgICAgICBwcm9kdWN0LmRpc2NvdW50UHJpY2UgPCBwcm9kdWN0LnByaWNlICYmIFxyXG4gICAgICAgICAgIHRoaXMuZGlzY291bnQoKSA+IDA7XHJcbiAgfSk7XHJcblxyXG4gIG5nT25Jbml0KCk6IHZvaWQge1xyXG4gICAgLy8gQ2hlY2sgbG9naW4gc3RhdHVzIC0gbG9vayBmb3IgY29tbW9uIHRva2VuIGtleXNcclxuICAgIGNvbnN0IHRva2VuID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3Rva2VuJykgfHwgXHJcbiAgICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd1c2VyVG9rZW4nKSB8fCBcclxuICAgICAgICAgICAgICAgICAgbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ1Rva2VuJyk7XHJcbiAgICB0aGlzLmlzTG9nZ2VkSW4uc2V0KCEhdG9rZW4pO1xyXG5cclxuICAgIC8vIFNjcm9sbCB0byB0b3Agd2hlbiBjb21wb25lbnQgaW5pdGlhbGl6ZXNcclxuICAgIHdpbmRvdy5zY3JvbGxUbyh7IHRvcDogMCwgYmVoYXZpb3I6ICdzbW9vdGgnIH0pO1xyXG4gICAgXHJcbiAgICB0aGlzLmFjdGl2ZVJvdXRlLnBhcmFtTWFwLnN1YnNjcmliZSgocGFyYW1zKSA9PiB7XHJcbiAgICAgIHRoaXMucHJvZHVjdElkID0gTnVtYmVyKHBhcmFtcy5nZXQoJ2lkJykpO1xyXG5cclxuICAgICAgLy8gU2Nyb2xsIHRvIHRvcCB3aGVuIHJvdXRlIHBhcmFtZXRlciBjaGFuZ2VzIChuYXZpZ2F0aW5nIHRvIGRpZmZlcmVudCBwcm9kdWN0KVxyXG4gICAgICB3aW5kb3cuc2Nyb2xsVG8oeyB0b3A6IDAsIGJlaGF2aW9yOiAnc21vb3RoJyB9KTtcclxuXHJcbiAgICAgIC8vIEdldCBwcm9kdWN0IGRldGFpbHNcclxuICAgICAgdGhpcy5wcm9kdWN0U2Vydi5nZXRQcm9kdWN0QnlJZCh0aGlzLnByb2R1Y3RJZCkuc3Vic2NyaWJlKHtcclxuICAgICAgICBuZXh0OiAocHJvZHVjdDogcHJvZHVjdCB8IG51bGwpID0+IHtcclxuICAgICAgICAgIGlmIChwcm9kdWN0KSB7XHJcbiAgICAgICAgICAgIHRoaXMuUHJvZHVjdEJ5SWQuc2V0KHByb2R1Y3QpO1xyXG4gICAgICAgICAgICB0aGlzLmxvYWRSZXZpZXdzKCk7XHJcbiAgICAgICAgICAgIHRoaXMuY2hlY2tSZXZpZXdTdGF0dXMoKTtcclxuXHJcbiAgICAgICAgICAgIC8vIENhbGN1bGF0ZSBkaXNjb3VudCAtIGhhbmRsZSByZXZlcnNlZCBkYXRhIGVudHJ5XHJcbiAgICAgICAgICAgIGlmIChwcm9kdWN0LmRpc2NvdW50UHJpY2UpIHtcclxuICAgICAgICAgICAgICAvLyBDaGVjayBpZiBkYXRhIGlzIHJldmVyc2VkIChwcmljZSA8IGRpc2NvdW50UHJpY2UgbWVhbnMgZGF0YSBlbnRyeSBlcnJvcilcclxuICAgICAgICAgICAgICBpZiAocHJvZHVjdC5wcmljZSA8IHByb2R1Y3QuZGlzY291bnRQcmljZSkge1xyXG4gICAgICAgICAgICAgICAgLy8gRGF0YSBpcyByZXZlcnNlZDogc3dhcCB0aGVtIGZvciBkaXNwbGF5XHJcbiAgICAgICAgICAgICAgICAvLyBkaXNjb3VudFByaWNlIGlzIGFjdHVhbGx5IHRoZSBoaWdoZXIgcHJpY2UgKG9yaWdpbmFsKVxyXG4gICAgICAgICAgICAgICAgLy8gcHJpY2UgaXMgYWN0dWFsbHkgdGhlIGxvd2VyIHByaWNlIChkaXNjb3VudGVkKVxyXG4gICAgICAgICAgICAgICAgY29uc3Qgb3JpZ2luYWxQcmljZSA9IHByb2R1Y3QuZGlzY291bnRQcmljZTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IGRpc2NvdW50ZWRQcmljZSA9IHByb2R1Y3QucHJpY2U7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBkaXNjb3VudEFtb3VudCA9IG9yaWdpbmFsUHJpY2UgLSBkaXNjb3VudGVkUHJpY2U7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRpc2NvdW50LnNldChNYXRoLm1heCgwLCBkaXNjb3VudEFtb3VudCkpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5wZXJkaXNjb3VudC5zZXQoXHJcbiAgICAgICAgICAgICAgICAgIE1hdGgucm91bmQoKChvcmlnaW5hbFByaWNlIC0gZGlzY291bnRlZFByaWNlKSAvIG9yaWdpbmFsUHJpY2UpICogMTAwKVxyXG4gICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgIC8vIFN3YXAgdGhlIHZhbHVlcyBpbiB0aGUgcHJvZHVjdCBvYmplY3QgZm9yIGRpc3BsYXlcclxuICAgICAgICAgICAgICAgIGNvbnN0IHRlbXBQcmljZSA9IHByb2R1Y3QucHJpY2U7XHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0LnByaWNlID0gcHJvZHVjdC5kaXNjb3VudFByaWNlO1xyXG4gICAgICAgICAgICAgICAgcHJvZHVjdC5kaXNjb3VudFByaWNlID0gdGVtcFByaWNlO1xyXG4gICAgICAgICAgICAgIH0gZWxzZSBpZiAocHJvZHVjdC5kaXNjb3VudFByaWNlIDwgcHJvZHVjdC5wcmljZSkge1xyXG4gICAgICAgICAgICAgICAgLy8gTm9ybWFsIGNhc2U6IGRpc2NvdW50UHJpY2UgPCBwcmljZVxyXG4gICAgICAgICAgICAgICAgY29uc3QgZGlzY291bnRBbW91bnQgPSBwcm9kdWN0LnByaWNlIC0gcHJvZHVjdC5kaXNjb3VudFByaWNlO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kaXNjb3VudC5zZXQoTWF0aC5tYXgoMCwgZGlzY291bnRBbW91bnQpKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucGVyZGlzY291bnQuc2V0KFxyXG4gICAgICAgICAgICAgICAgICBNYXRoLnJvdW5kKCgocHJvZHVjdC5wcmljZSAtIHByb2R1Y3QuZGlzY291bnRQcmljZSkgLyBwcm9kdWN0LnByaWNlKSAqIDEwMClcclxuICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIC8vIE5vIGRpc2NvdW50IChwcmljZXMgYXJlIGVxdWFsKVxyXG4gICAgICAgICAgICAgICAgdGhpcy5kaXNjb3VudC5zZXQoMCk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnBlcmRpc2NvdW50LnNldCgwKTtcclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgLy8gUmVzZXQgZGlzY291bnQgaWYgbm8gdmFsaWQgZGlzY291bnRcclxuICAgICAgICAgICAgICB0aGlzLmRpc2NvdW50LnNldCgwKTtcclxuICAgICAgICAgICAgICB0aGlzLnBlcmRpc2NvdW50LnNldCgwKTtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8gR2V0IHJlbGF0ZWQgcHJvZHVjdHMgYnkgY2F0ZWdvcnlcclxuICAgICAgICAgICAgdGhpcy5wcm9kdWN0U2Vydi5nZXRQcm9kdWN0QnlDYXRlZ29yeShwcm9kdWN0LmNhdGVnb3J5SWQpLnN1YnNjcmliZSh7XHJcbiAgICAgICAgICAgICAgbmV4dDogKGNhdGVnb3J5UHJvZHVjdHM6IHByb2R1Y3RbXSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5wcm9kdWN0c0J5Q2F0ZWdvcnkgPSBjYXRlZ29yeVByb2R1Y3RzXHJcbiAgICAgICAgICAgICAgICAgIC5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0uaWQgIT09IHRoaXMucHJvZHVjdElkKVxyXG4gICAgICAgICAgICAgICAgICAuc2xpY2UoMCwgOCk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbGF0ZWRQcm9kdWN0cy5zZXQodGhpcy5wcm9kdWN0c0J5Q2F0ZWdvcnkpO1xyXG4gICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgZXJyb3I6IChlcnIpID0+IHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm9yIGxvYWRpbmcgcmVsYXRlZCBwcm9kdWN0czonLCBlcnIpO1xyXG4gICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgZXJyb3I6IChlcnIpID0+IHtcclxuICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm9yIGxvYWRpbmcgcHJvZHVjdDonLCBlcnIpO1xyXG4gICAgICAgIH0sXHJcbiAgICAgIH0pO1xyXG4gICAgfSk7XHJcblxyXG4gICAgdGhpcy5pc0ZhdiA9IGNvbXB1dGVkKCgpID0+XHJcbiAgICAgIHRoaXMuZmF2U2Vydi5mYXZsaXN0KCkuc29tZSgoZikgPT4gZi5pZCA9PT0gdGhpcy5Qcm9kdWN0QnlJZCgpPy5pZClcclxuICAgICk7XHJcbiAgfVxyXG5cclxuICBnb0JhY2soKSB7XHJcbiAgICB0aGlzLmxvY2F0aW9uLmJhY2soKTtcclxuICB9XHJcbiAgZGVjUXVhbnRpdHkocXVhbnRpdHk6IHN0cmluZykge1xyXG4gICAgaWYgKCtxdWFudGl0eSA8PSAwKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHRoaXMucXVhbnRpdHlOdW0uc2V0KE51bWJlcigrcXVhbnRpdHkgLSAxKSk7XHJcbiAgICB9XHJcbiAgfVxyXG4gIGluY1F1YW50aXR5KHF1YW50aXR5OiBzdHJpbmcpIHtcclxuICAgIHRoaXMucXVhbnRpdHlOdW0uc2V0KE51bWJlcigrcXVhbnRpdHkgKyAxKSk7XHJcbiAgfVxyXG4gIGFkZFRvY2FydChpZDogbnVtYmVyLCBxdWFudGl0eTogc3RyaW5nKSB7XHJcbiAgICB0aGlzLmNhcnRTZXJ2LmFkZHRvY2FydChpZCwgK3F1YW50aXR5KTtcclxuICB9XHJcbiAgYWRkVG9GYXYoaWQ6IG51bWJlcikge1xyXG4gICAgdGhpcy5mYXZTZXJ2LmFkZFRvRmF2KGlkKTtcclxuICB9XHJcblxyXG4gIGdldFByb2R1Y3RJbWFnZShwcm9kdWN0OiBwcm9kdWN0IHwgbnVsbCk6IHN0cmluZyB7XHJcbiAgICBpZiAoIXByb2R1Y3QpIHJldHVybiAnJztcclxuICAgIFxyXG4gICAgLy8gVXNlIGltYWdlVXJsIGZyb20gdGhlIHByb2R1Y3RcclxuICAgIGlmIChwcm9kdWN0LmltYWdlVXJsKSB7XHJcbiAgICAgIC8vIElmIGl0J3MgYWxyZWFkeSBhIGZ1bGwgVVJMLCByZXR1cm4gYXMgaXNcclxuICAgICAgaWYgKHByb2R1Y3QuaW1hZ2VVcmwuc3RhcnRzV2l0aCgnaHR0cDovLycpIHx8IHByb2R1Y3QuaW1hZ2VVcmwuc3RhcnRzV2l0aCgnaHR0cHM6Ly8nKSkge1xyXG4gICAgICAgIHJldHVybiBwcm9kdWN0LmltYWdlVXJsO1xyXG4gICAgICB9XHJcbiAgICAgIC8vIElmIGl0J3MgYSByZWxhdGl2ZSBwYXRoLCBjb25zdHJ1Y3QgdGhlIGZ1bGwgVVJMXHJcbiAgICAgIGlmIChwcm9kdWN0LmltYWdlVXJsLnN0YXJ0c1dpdGgoJy8nKSkge1xyXG4gICAgICAgIHJldHVybiBgaHR0cDovL2xvY2FsaG9zdDo1MDYyJHtwcm9kdWN0LmltYWdlVXJsfWA7XHJcbiAgICAgIH1cclxuICAgICAgLy8gSWYgaXQncyBqdXN0IGEgZmlsZW5hbWUgb3IgcmVsYXRpdmUgcGF0aCwgY29uc3RydWN0IHRoZSBmdWxsIFVSTFxyXG4gICAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi8ke3Byb2R1Y3QuaW1hZ2VVcmx9YDtcclxuICAgIH1cclxuICAgIFxyXG4gICAgLy8gRmFsbGJhY2sgdG8gYSBwbGFjZWhvbGRlciBpZiBubyBpbWFnZVxyXG4gICAgcmV0dXJuICdhc3NldHMvaW1hZ2VzL3BsYWNlaG9sZGVyLnBuZyc7XHJcbiAgfVxyXG5cclxuICBsb2FkUmV2aWV3cygpIHtcclxuICAgIHRoaXMucmV2aWV3U2Vydi5nZXRQcm9kdWN0UmV2aWV3cyh0aGlzLnByb2R1Y3RJZCkuc3Vic2NyaWJlKHJlcyA9PiB7XHJcbiAgICAgIHRoaXMucmV2aWV3cy5zZXQocmVzKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgY2hlY2tSZXZpZXdTdGF0dXMoKSB7XHJcbiAgICBpZiAodGhpcy5pc0xvZ2dlZEluKCkpIHtcclxuICAgICAgdGhpcy5yZXZpZXdTZXJ2LmdldFJldmlld1N0YXR1cyh0aGlzLnByb2R1Y3RJZCkuc3Vic2NyaWJlKHJlcyA9PiB7XHJcbiAgICAgICAgdGhpcy5yZXZpZXdTdGF0dXMuc2V0KHJlcyk7XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgc3VibWl0UmV2aWV3KCkge1xyXG4gICAgaWYgKHRoaXMubmV3UmV2aWV3KCkucmF0aW5nIDwgMSB8fCB0aGlzLm5ld1JldmlldygpLnJhdGluZyA+IDUpIHtcclxuICAgICAgYWxlcnQoJ1BsZWFzZSBzZWxlY3QgYSByYXRpbmcgYmV0d2VlbiAxIGFuZCA1Jyk7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoIXRoaXMubmV3UmV2aWV3KCkuY29tbWVudC50cmltKCkpIHtcclxuICAgICAgYWxlcnQoJ1BsZWFzZSBlbnRlciBhIGNvbW1lbnQnKTtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIHRoaXMuaXNTdWJtaXR0aW5nUmV2aWV3LnNldCh0cnVlKTtcclxuICAgIHRoaXMucmV2aWV3U2Vydi5hZGRSZXZpZXcoe1xyXG4gICAgICBwcm9kdWN0SWQ6IHRoaXMucHJvZHVjdElkLFxyXG4gICAgICByYXRpbmc6IHRoaXMubmV3UmV2aWV3KCkucmF0aW5nLFxyXG4gICAgICBjb21tZW50OiB0aGlzLm5ld1JldmlldygpLmNvbW1lbnRcclxuICAgIH0pLnN1YnNjcmliZShyZXMgPT4ge1xyXG4gICAgICB0aGlzLmlzU3VibWl0dGluZ1Jldmlldy5zZXQoZmFsc2UpO1xyXG4gICAgICBpZiAocmVzKSB7XHJcbiAgICAgICAgdGhpcy5sb2FkUmV2aWV3cygpO1xyXG4gICAgICAgIHRoaXMuY2hlY2tSZXZpZXdTdGF0dXMoKTtcclxuICAgICAgICB0aGlzLm5ld1Jldmlldy5zZXQoeyByYXRpbmc6IDUsIGNvbW1lbnQ6ICcnIH0pO1xyXG4gICAgICAgIGFsZXJ0KCdSZXZpZXcgc3VibWl0dGVkIHN1Y2Nlc3NmdWxseSEnKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBzZXRSYXRpbmcocmF0aW5nOiBudW1iZXIpIHtcclxuICAgIHRoaXMubmV3UmV2aWV3LnVwZGF0ZShyID0+ICh7IC4uLnIsIHJhdGluZyB9KSk7XHJcbiAgfVxyXG5cclxuICBnZXRTdGFycyhyYXRpbmc6IG51bWJlcik6IG51bWJlcltdIHtcclxuICAgIHJldHVybiBBcnJheSg1KS5maWxsKDApLm1hcCgoXywgaSkgPT4gaSArIDEpO1xyXG4gIH1cclxufVxyXG4iLCI8ZGl2XHJcbiAgY2xhc3M9XCJwcm9kdWN0LWRldGFpbHMtcGFnZSBiZy1ncmFkaWVudC10by1iciBmcm9tLVt2YXIoLS1iZy1wcmltYXJ5KV0gdG8tW3ZhcigtLWJnLXNlY29uZGFyeSldIG1pbi1oLXNjcmVlbiBwYi0xNiB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi01MDBcIlxyXG4gIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc21vb3RoKTtcIj5cclxuICA8bWFpbiBjbGFzcz1cIm1heC13LTd4bCBteC1hdXRvIHAtNCBtZDpwLTYgbGc6cC0xMFwiPlxyXG4gICAgPGJ1dHRvblxyXG4gICAgICBjbGFzcz1cImJhY2stYnRuIGZsZXggZ2FwLTIgaXRlbXMtY2VudGVyIG1iLTYgY3Vyc29yLXBvaW50ZXIgdGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgZ3JvdXBcIlxyXG4gICAgICAoY2xpY2spPVwiZ29CYWNrKClcIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCI+XHJcbiAgICAgIDxpIGNsYXNzPVwiZmEtc29saWQgZmEtYW5nbGVzLWxlZnQgdHJhbnNmb3JtIGdyb3VwLWhvdmVyOi10cmFuc2xhdGUteC0xIHRyYW5zaXRpb24tdHJhbnNmb3JtIGR1cmF0aW9uLTMwMFwiPjwvaT5cclxuICAgICAgPHAgY2xhc3M9XCJmb250LW1lZGl1bVwiPkJhY2sgdG8gUHJvZHVjdHM8L3A+XHJcbiAgICA8L2J1dHRvbj5cclxuXHJcbiAgICA8c2VjdGlvbiBjbGFzcz1cImdyaWQgZ3JpZC1jb2xzLTEgbGc6Z3JpZC1jb2xzLTIgZ2FwLTYgbWQ6Z2FwLTggbGc6Z2FwLTEyIGl0ZW1zLXN0YXJ0XCI+XHJcbiAgICAgIDwhLS0gUHJvZHVjdCBJbWFnZSAtLT5cclxuICAgICAgPGRpdiBjbGFzcz1cInNwYWNlLXktNFwiPlxyXG4gICAgICAgIDxkaXZcclxuICAgICAgICAgIGNsYXNzPVwicm91bmRlZC0yeGwgb3ZlcmZsb3ctaGlkZGVuIGJnLVt2YXIoLS1iZy1jYXJkKV0gcC00IG1kOnAtNiBzaGFkb3cteGwgYm9yZGVyLTIgYm9yZGVyLVt2YXIoLS1ib3JkZXItY29sb3IpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi00MDAgaG92ZXI6c2hhZG93LTJ4bFwiXHJcbiAgICAgICAgICBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7IGJveC1zaGFkb3c6IDAgMTBweCAzMHB4IHZhcigtLXNoYWRvdy1tZCk7XCI+XHJcbiAgICAgICAgICA8ZGl2XHJcbiAgICAgICAgICAgIGNsYXNzPVwicmVsYXRpdmUgYmctZ3JhZGllbnQtdG8tYnIgZnJvbS1bdmFyKC0tc2Vjb25kYXJ5KV0gdG8tW3ZhcigtLWJhY2tncm91bmQpXSByb3VuZGVkLXhsIHNoYWRvdy1sZyBvdmVyZmxvdy1oaWRkZW4gZ3JvdXBcIj5cclxuICAgICAgICAgICAgQGlmKHBlcmRpc2NvdW50KCkgPiAwICkge1xyXG4gICAgICAgICAgICA8c3BhblxyXG4gICAgICAgICAgICAgIGNsYXNzPVwiYWJzb2x1dGUgbGVmdC00IHRvcC00IHotMTAgaW5saW5lLWZsZXggaXRlbXMtY2VudGVyIHB4LTQgcHktMiByb3VuZGVkLWZ1bGwgdGV4dC1zbSBmb250LWJvbGQgYmctW3ZhcigtLWFjY2VudCldIHRleHQtd2hpdGUgc2hhZG93LTJ4bCBib3JkZXItMiBib3JkZXItd2hpdGUgYW5pbWF0ZS1wdWxzZVwiPlxyXG4gICAgICAgICAgICAgIHt7cGVyZGlzY291bnQoKX19JSBPRkZcclxuICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICA8aW1nIFtzcmNdPVwiZ2V0UHJvZHVjdEltYWdlKFByb2R1Y3RCeUlkKCkpXCIgW2FsdF09XCJQcm9kdWN0QnlJZCgpPy5uYW1lIHx8ICdQcm9kdWN0IGltYWdlJ1wiXHJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ3LWZ1bGwgaC1hdXRvIG9iamVjdC1jb3ZlciB0cmFuc2l0aW9uLXRyYW5zZm9ybSBkdXJhdGlvbi01MDAgZ3JvdXAtaG92ZXI6c2NhbGUtMTEwXCJcclxuICAgICAgICAgICAgICBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCJcclxuICAgICAgICAgICAgICAoZXJyb3IpPVwiJGV2ZW50LnRhcmdldC5zcmM9J2Fzc2V0cy9pbWFnZXMvcGxhY2Vob2xkZXIucG5nJ1wiIC8+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8IS0tIFByb2R1Y3QgSW5mbyAtLT5cclxuICAgICAgPGRpdlxyXG4gICAgICAgIGNsYXNzPVwiYmctW3ZhcigtLWJnLWNhcmQpXSByb3VuZGVkLTJ4bCBzaGFkb3cteGwgbGc6cC04IGZsZXgganVzdGlmeS1iZXR3ZWVuIGZsZXgtY29sIHAtNiBib3JkZXItMiBib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTQwMCBob3ZlcjpzaGFkb3ctMnhsXCJcclxuICAgICAgICBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7IGJveC1zaGFkb3c6IDAgMTBweCAzMHB4IHZhcigtLXNoYWRvdy1tZCk7XCI+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cInRvcFwiPlxyXG4gICAgICAgICAgPGgxIGNsYXNzPVwidGV4dC0yeGwgbWQ6dGV4dC0zeGwgbGc6dGV4dC00eGwgZm9udC1ib2xkIGxlYWRpbmctdGlnaHQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gbWItNFwiPlxyXG4gICAgICAgICAgICB7e1Byb2R1Y3RCeUlkKCk/Lm5hbWV9fTwvaDE+XHJcblxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm10LTYgZmxleCBpdGVtcy1lbmQgZ2FwLTQgZmxleC13cmFwXCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LTFcIj5cclxuICAgICAgICAgICAgICBAaWYoc2hvd0Rpc2NvdW50KCkpe1xyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LTN4bCBtZDp0ZXh0LTR4bCBsZzp0ZXh0LTV4bCBmb250LWJvbGQgdGV4dC1bdmFyKC0tYWNjZW50KV0gbWItMlwiXHJcbiAgICAgICAgICAgICAgICBzdHlsZT1cInRleHQtc2hhZG93OiAwIDJweCA0cHggdmFyKC0tc2hhZG93LXNtKTtcIj5cclxuICAgICAgICAgICAgICAgIHt7UHJvZHVjdEJ5SWQoKT8uZGlzY291bnRQcmljZSB8IG51bWJlcjonMS4wLTAnfX0gRUdQXHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtYmFzZSB0ZXh0LVt2YXIoLS10ZXh0LW11dGVkKV0gbGluZS10aHJvdWdoIG1iLTFcIj57e1Byb2R1Y3RCeUlkKCk/LnByaWNlIHxcclxuICAgICAgICAgICAgICAgIG51bWJlcjonMS4wLTAnfX0gRUdQPC9kaXY+XHJcbiAgICAgICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJ0ZXh0LXNtIHRleHQtW3ZhcigtLWFjY2VudCldIGZvbnQtc2VtaWJvbGQgYmctW3ZhcigtLWFjY2VudCldLzEwIHB4LTMgcHktMSByb3VuZGVkLWxnIGlubGluZS1ibG9ja1wiPlxyXG4gICAgICAgICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtdGFnIG1yLTFcIj48L2k+WW91IHNhdmUge3tkaXNjb3VudCgpIHwgbnVtYmVyOicxLjAtMCd9fSBFR1BcclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgQGVsc2Uge1xyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LTN4bCBtZDp0ZXh0LTR4bCBsZzp0ZXh0LTV4bCBmb250LWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV1cIlxyXG4gICAgICAgICAgICAgICAgc3R5bGU9XCJ0ZXh0LXNoYWRvdzogMCAycHggNHB4IHZhcigtLXNoYWRvdy1zbSk7XCI+XHJcbiAgICAgICAgICAgICAgICB7e1Byb2R1Y3RCeUlkKCk/LnByaWNlIHwgbnVtYmVyOicxLjAtMCd9fSBFR1BcclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1sLWF1dG9cIj5cclxuICAgICAgICAgICAgICA8YnV0dG9uIChjbGljayk9XCJhZGRUb0ZhdihQcm9kdWN0QnlJZCgpIS5pZClcIlxyXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJ3LTEyIGgtMTIgcm91bmRlZC1mdWxsIGJvcmRlci0yIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gYmctW3ZhcigtLWJnLXByaW1hcnkpXSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi00MDAgaG92ZXI6YmctW3ZhcigtLWFjY2VudCldIGhvdmVyOmJvcmRlci1bdmFyKC0tYWNjZW50KV0gaG92ZXI6c2NhbGUtMTEwXCJcclxuICAgICAgICAgICAgICAgIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2UtYm91bmNlKTtcIlxyXG4gICAgICAgICAgICAgICAgW2F0dHIuYXJpYS1sYWJlbF09XCJpc0ZhdigpID8gJ1JlbW92ZSBmcm9tIGZhdm9yaXRlcycgOiAnQWRkIHRvIGZhdm9yaXRlcydcIj5cclxuICAgICAgICAgICAgICAgIDxpIGNsYXNzPVwiZmEtaGVhcnQgdGV4dC14bFwiXHJcbiAgICAgICAgICAgICAgICAgIFtuZ0NsYXNzXT1cImlzRmF2KCkgPyAnZmEtc29saWQgdGV4dC1bdmFyKC0tYWNjZW50KV0nIDogJ2ZhLXJlZ3VsYXIgdGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSdcIj48L2k+XHJcbiAgICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPCEtLSBTdG9jayAmIERlbGl2ZXJ5IEluZm8gLS0+XHJcbiAgICAgICAgPGRpdlxyXG4gICAgICAgICAgY2xhc3M9XCJtdC02IGJvcmRlci0yIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gcm91bmRlZC14bCBwLTQgbWQ6cC01IGJnLVt2YXIoLS1iZy1wcmltYXJ5KV0gZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTQgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGhvdmVyOmJvcmRlci1bdmFyKC0tYWNjZW50KV1cIlxyXG4gICAgICAgICAgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXgtMVwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZm9udC1zZW1pYm9sZCB0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXSBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMlwiPlxyXG4gICAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLXRydWNrIHRleHQtW3ZhcigtLWFjY2VudCldXCI+PC9pPlxyXG4gICAgICAgICAgICAgIERlbGl2ZXJ5IGluIDEwLTE1IG1pbnNcclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LXhzIHRleHQtW3ZhcigtLXRleHQtbXV0ZWQpXSBtdC0xXCI+U2hpcG1lbnQgb2YgMSBpdGVtPC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICBAaWYoUHJvZHVjdEJ5SWQoKT8uc3RvY2s/LlswXSAmJiBQcm9kdWN0QnlJZCgpPy5zdG9jaz8uWzBdIS5xdWFudGl0eSA+MCl7XHJcbiAgICAgICAgICA8ZGl2XHJcbiAgICAgICAgICAgIGNsYXNzPVwidGV4dC1zbSBmb250LWJvbGQgdGV4dC1bdmFyKC0tYWNjZW50KV0gYmctW3ZhcigtLWFjY2VudCldLzEwIHB4LTQgcHktMiByb3VuZGVkLWxnIGJvcmRlci0yIGJvcmRlci1bdmFyKC0tYWNjZW50KV0vMzBcIj5cclxuICAgICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtY2hlY2stY2lyY2xlIG1yLTFcIj48L2k+SW4gU3RvY2tcclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgQGVsc2V7XHJcbiAgICAgICAgICA8ZGl2XHJcbiAgICAgICAgICAgIGNsYXNzPVwidGV4dC1zbSBmb250LWJvbGQgdGV4dC1yZWQtNTAwIGJnLXJlZC01MCBkYXJrOmJnLXJlZC05MDAvMjAgcHgtNCBweS0yIHJvdW5kZWQtbGcgYm9yZGVyLTIgYm9yZGVyLXJlZC0zMDAgZGFyazpib3JkZXItcmVkLTcwMFwiPlxyXG4gICAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS10aW1lcy1jaXJjbGUgbXItMVwiPjwvaT5PdXQgb2YgU3RvY2tcclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwhLS0gUXVhbnRpdHkgJiBBZGQgdG8gQ2FydCAtLT5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwibXQtNlwiPlxyXG4gICAgICAgICAgQGlmKFByb2R1Y3RCeUlkKCk/LnN0b2NrPy5bMF0pe1xyXG4gICAgICAgICAgPGxhYmVsIGZvcj1cInF0eVwiIGNsYXNzPVwiYmxvY2sgdGV4dC1zbSBmb250LXNlbWlib2xkIHRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIG1iLTNcIj5cclxuICAgICAgICAgICAgUXVhbnRpdHlcclxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXhzIHRleHQtW3ZhcigtLXRleHQtbXV0ZWQpXSBmb250LW5vcm1hbFwiPlxyXG4gICAgICAgICAgICAgIChBdmFpbGFibGU6IHt7UHJvZHVjdEJ5SWQoKT8uc3RvY2s/LlswXT8ucXVhbnRpdHl9fSlcclxuICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICAgIH1cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtNCBmbGV4LXdyYXBcIj5cclxuICAgICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICAgIGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIgcm91bmRlZC14bCBib3JkZXItMiBib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildIG92ZXJmbG93LWhpZGRlbiBiZy1bdmFyKC0tYmctcHJpbWFyeSldXCI+XHJcbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImRlY1wiXHJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInB4LTQgcHktMiB0ZXh0LXhsIHRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIGhvdmVyOmJnLVt2YXIoLS1iZy1zZWNvbmRhcnkpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDBcIlxyXG4gICAgICAgICAgICAgICAgKGNsaWNrKT1cImRlY1F1YW50aXR5KGlucHV0UXVhbnRpdHkudmFsdWUpXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPlxyXG4gICAgICAgICAgICAgICAg4oiSXHJcbiAgICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICAgICAgPGlucHV0IGlkPVwicXR5XCIgdHlwZT1cIm51bWJlclwiIFt2YWx1ZV09XCJxdWFudGl0eU51bSgpXCIgbWluPVwiMVwiXHJcbiAgICAgICAgICAgICAgICBbbWF4XT1cIlByb2R1Y3RCeUlkKCk/LnN0b2NrPy5bMF0/LnF1YW50aXR5IHx8IDEwXCJcclxuICAgICAgICAgICAgICAgIGNsYXNzPVwidy0yMCB0ZXh0LWNlbnRlciBvdXRsaW5lLW5vbmUgcC0yIGJnLVt2YXIoLS1iZy1wcmltYXJ5KV0gdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gYm9yZGVyLXgtMiBib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildXCJcclxuICAgICAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJRdWFudGl0eVwiICNpbnB1dFF1YW50aXR5IHJlYWRvbmx5IC8+XHJcbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImluY1wiXHJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInB4LTQgcHktMiB0ZXh0LXhsIHRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIGhvdmVyOmJnLVt2YXIoLS1iZy1zZWNvbmRhcnkpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDBcIlxyXG4gICAgICAgICAgICAgICAgKGNsaWNrKT1cImluY1F1YW50aXR5KGlucHV0UXVhbnRpdHkudmFsdWUpXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPlxyXG4gICAgICAgICAgICAgICAgK1xyXG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImFkZFRvQ2FydFwiXHJcbiAgICAgICAgICAgICAgY2xhc3M9XCJmbGV4LTEgbGc6ZmxleC1ub25lIGJnLVt2YXIoLS1hY2NlbnQpXSBob3ZlcjpiZy1bdmFyKC0tYWNjZW50KV0vOTAgdGV4dC13aGl0ZSBmb250LWJvbGQgcm91bmRlZC14bCBweC04IHB5LTMgc2hhZG93LWxnIGhvdmVyOnNoYWRvdy14bCB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi00MDAgdHJhbnNmb3JtIGhvdmVyOnNjYWxlLTEwNSBkaXNhYmxlZDpvcGFjaXR5LTUwIGRpc2FibGVkOmN1cnNvci1ub3QtYWxsb3dlZCBkaXNhYmxlZDpob3ZlcjpzY2FsZS0xMDBcIlxyXG4gICAgICAgICAgICAgIChjbGljayk9XCJhZGRUb2NhcnQoUHJvZHVjdEJ5SWQoKT8uaWQhLCBpbnB1dFF1YW50aXR5LnZhbHVlKVwiXHJcbiAgICAgICAgICAgICAgW2Rpc2FibGVkXT1cIiFQcm9kdWN0QnlJZCgpPy5zdG9jaz8uWzBdIHx8IFByb2R1Y3RCeUlkKCk/LnN0b2NrPy5bMF0hLnF1YW50aXR5IDw9MFwiXHJcbiAgICAgICAgICAgICAgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1ib3VuY2UpO1wiPlxyXG4gICAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWNhcnQtcGx1cyBtci0yXCI+PC9pPkFkZCB0byBDYXJ0XHJcbiAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPCEtLSBQcm9kdWN0IERlc2NyaXB0aW9uIC0tPlxyXG4gICAgICAgIDxkaXZcclxuICAgICAgICAgIGNsYXNzPVwiYmctW3ZhcigtLWJnLXByaW1hcnkpXSByb3VuZGVkLXhsIHAtNSBtZDpwLTYgc2hhZG93LWxnIHctZnVsbCBibG9jayBtdC02IGJvcmRlci0yIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGhvdmVyOnNoYWRvdy14bFwiXHJcbiAgICAgICAgICBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCI+XHJcbiAgICAgICAgICA8aDMgY2xhc3M9XCJ0ZXh0LWxnIGZvbnQtYm9sZCB0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXSBtYi0zIGZsZXggaXRlbXMtY2VudGVyIGdhcC0yXCI+XHJcbiAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWluZm8tY2lyY2xlIHRleHQtW3ZhcigtLWFjY2VudCldXCI+PC9pPlxyXG4gICAgICAgICAgICBQcm9kdWN0IERlc2NyaXB0aW9uXHJcbiAgICAgICAgICA8L2gzPlxyXG4gICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LXNtIG1kOnRleHQtYmFzZSB0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIGxlYWRpbmctcmVsYXhlZFwiPnt7UHJvZHVjdEJ5SWQoKT8uZGVzY3JpcHRpb24gfHxcclxuICAgICAgICAgICAgJ05vIGRlc2NyaXB0aW9uIGF2YWlsYWJsZSBmb3IgdGhpcyBwcm9kdWN0Lid9fTwvcD5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcbiAgICA8L3NlY3Rpb24+XHJcblxyXG4gICAgPCEtLSBSZXZpZXdzIFNlY3Rpb24gLS0+XHJcbiAgICA8c2VjdGlvblxyXG4gICAgICBjbGFzcz1cIm10LTEyIGJnLVt2YXIoLS1iZy1wcmltYXJ5KV0gcm91bmRlZC0yeGwgcC02IG1kOnAtOCBzaGFkb3ctbGcgYm9yZGVyLTIgYm9yZGVyLVt2YXIoLS1ib3JkZXItY29sb3IpXVwiPlxyXG4gICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LWNvbCBtZDpmbGV4LXJvdyBtZDppdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIGdhcC00IG1iLThcIj5cclxuICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgPGgyIGNsYXNzPVwidGV4dC0yeGwgbWQ6dGV4dC0zeGwgZm9udC1leHRyYWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTNcIj5cclxuICAgICAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1zdGFyIHRleHQtW3ZhcigtLXN0YXItY29sb3IsICNmZmMxMDcpXVwiPjwvaT5cclxuICAgICAgICAgICAgQ3VzdG9tZXIgUmV2aWV3c1xyXG4gICAgICAgICAgPC9oMj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiBtdC0yXCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IHRleHQtW3ZhcigtLXN0YXItY29sb3IsICNmZmMxMDcpXVwiPlxyXG4gICAgICAgICAgICAgIEBmb3IgKHN0YXIgb2YgZ2V0U3RhcnMoUHJvZHVjdEJ5SWQoKT8ucmF0aW5nIHx8IDApOyB0cmFjayBzdGFyKSB7XHJcbiAgICAgICAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1zdGFyXCI+PC9pPlxyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBmb250LW1lZGl1bVwiPlxyXG4gICAgICAgICAgICAgICh7eyBQcm9kdWN0QnlJZCgpPy5yYXRpbmcgfHwgMCB8IG51bWJlcjonMS4xLTEnIH19IC8gNS4wIGJhc2VkIG9uIHt7IHJldmlld3MoKS5sZW5ndGggfX0gcmV2aWV3cylcclxuICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgPGRpdiBjbGFzcz1cImdyaWQgbGc6Z3JpZC1jb2xzLTMgZ2FwLThcIj5cclxuICAgICAgICA8IS0tIFJldmlldyBGb3JtIC0tPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsZzpjb2wtc3Bhbi0xIGJvcmRlci1iIGxnOmJvcmRlci1iLTAgbGc6Ym9yZGVyLXIgYm9yZGVyLVt2YXIoLS1ib3JkZXItY29sb3IpXSBwYi04IGxnOnBiLTAgbGc6cHItOFwiPlxyXG4gICAgICAgICAgPGgzIGNsYXNzPVwidGV4dC14bCBmb250LWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gbWItNFwiPkxlYXZlIGEgUmV2aWV3PC9oMz5cclxuXHJcbiAgICAgICAgICBAaWYgKCFpc0xvZ2dlZEluKCkpIHtcclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gcm91bmRlZC14bCBwLTUgdGV4dC1jZW50ZXJcIj5cclxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIG1iLTRcIj5Pbmx5IHZlcmlmaWVkIGJ1eWVycyBjYW4gcmV2aWV3IHRoaXMgcHJvZHVjdC48L3A+XHJcbiAgICAgICAgICAgIDxhIGhyZWY9XCIvbG9naW5cIlxyXG4gICAgICAgICAgICAgIGNsYXNzPVwiaW5saW5lLWJsb2NrIGJnLVt2YXIoLS1hY2NlbnQpXSB0ZXh0LXdoaXRlIHB4LTYgcHktMiByb3VuZGVkLWxnIGZvbnQtYm9sZCBob3ZlcjpvcGFjaXR5LTkwIHRyYW5zaXRpb24tYWxsXCI+TG9naW5cclxuICAgICAgICAgICAgICB0byBSZXZpZXc8L2E+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIH0gQGVsc2UgaWYgKCFyZXZpZXdTdGF0dXMoKS5jYW5SZXZpZXcpIHtcclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gcm91bmRlZC14bCBwLTUgdGV4dC1jZW50ZXIgYm9yZGVyLWwtNCBib3JkZXItW3ZhcigtLWFjY2VudCldXCI+XHJcbiAgICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBmb250LW1lZGl1bVwiPnt7IHJldmlld1N0YXR1cygpLm1lc3NhZ2UgfX08L3A+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIH0gQGVsc2Uge1xyXG4gICAgICAgICAgPGZvcm0gKHN1Ym1pdCk9XCJzdWJtaXRSZXZpZXcoKVwiIGNsYXNzPVwic3BhY2UteS00XCI+XHJcbiAgICAgICAgICAgIDxkaXY+XHJcbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzPVwiYmxvY2sgdGV4dC1zbSBmb250LWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBtYi0yXCI+WW91ciBSYXRpbmc8L2xhYmVsPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGdhcC0yIHRleHQtMnhsXCI+XHJcbiAgICAgICAgICAgICAgICBAZm9yIChzdGFyIG9mIFsxLDIsMyw0LDVdOyB0cmFjayBzdGFyKSB7XHJcbiAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiAoY2xpY2spPVwic2V0UmF0aW5nKHN0YXIpXCIgY2xhc3M9XCJob3ZlcjpzY2FsZS0xMTAgdHJhbnNpdGlvbi10cmFuc2Zvcm1cIj5cclxuICAgICAgICAgICAgICAgICAgPGlcclxuICAgICAgICAgICAgICAgICAgICBbY2xhc3NdPVwic3RhciA8PSBuZXdSZXZpZXcoKS5yYXRpbmcgPyAnZmEtc29saWQgZmEtc3RhciB0ZXh0LVt2YXIoLS1zdGFyLWNvbG9yLCAjZmZjMTA3KV0nIDogJ2ZhLXJlZ3VsYXIgZmEtc3RhciB0ZXh0LWdyYXktMzAwJ1wiPjwvaT5cclxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuXHJcbiAgICAgICAgICAgIDxkaXY+XHJcbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzPVwiYmxvY2sgdGV4dC1zbSBmb250LWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBtYi0yXCI+Q29tbWVudDwvbGFiZWw+XHJcbiAgICAgICAgICAgICAgPHRleHRhcmVhIFsobmdNb2RlbCldPVwibmV3UmV2aWV3KCkuY29tbWVudFwiIG5hbWU9XCJjb21tZW50XCIgcm93cz1cIjRcIlxyXG4gICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJTaGFyZSB5b3VyIGV4cGVyaWVuY2Ugd2l0aCB0aGlzIHByb2R1Y3QuLi5cIlxyXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJ3LWZ1bGwgYmctW3ZhcigtLWJnLXNlY29uZGFyeSldIGJvcmRlci0yIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gcm91bmRlZC14bCBwLTMgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gb3V0bGluZS1ub25lIGZvY3VzOmJvcmRlci1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1hbGwgcmVzaXplLW5vbmVcIlxyXG4gICAgICAgICAgICAgICAgcmVxdWlyZWQ+PC90ZXh0YXJlYT5cclxuICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJzdWJtaXRcIiBbZGlzYWJsZWRdPVwiaXNTdWJtaXR0aW5nUmV2aWV3KClcIlxyXG4gICAgICAgICAgICAgIGNsYXNzPVwidy1mdWxsIGJnLVt2YXIoLS1hY2NlbnQpXSB0ZXh0LXdoaXRlIGZvbnQtYm9sZCBweS0zIHJvdW5kZWQteGwgc2hhZG93LWxnIGhvdmVyOnNoYWRvdy14bCBob3ZlcjpvcGFjaXR5LTkwIHRyYW5zaXRpb24tYWxsIHRyYW5zZm9ybSBhY3RpdmU6c2NhbGUtOTUgZGlzYWJsZWQ6b3BhY2l0eS01MFwiPlxyXG4gICAgICAgICAgICAgIEBpZiAoaXNTdWJtaXR0aW5nUmV2aWV3KCkpIHtcclxuICAgICAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS1zcGlubmVyIGZhLXNwaW4gbXItMlwiPjwvaT5TdWJtaXR0aW5nLi4uXHJcbiAgICAgICAgICAgICAgfSBAZWxzZSB7XHJcbiAgICAgICAgICAgICAgU3VibWl0IFJldmlld1xyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICA8L2Zvcm0+XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgIDwhLS0gUmV2aWV3cyBMaXN0IC0tPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJsZzpjb2wtc3Bhbi0yIHNwYWNlLXktNlwiPlxyXG4gICAgICAgICAgQGlmIChyZXZpZXdzKCkubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jZW50ZXIgcHktMTIgdGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXVwiPlxyXG4gICAgICAgICAgICA8aSBjbGFzcz1cImZhLXNvbGlkIGZhLWNvbW1lbnRzIHRleHQtNXhsIG1iLTQgb3BhY2l0eS0yMFwiPjwvaT5cclxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LWxnXCI+Tm8gcmV2aWV3cyB5ZXQuIEJlIHRoZSBmaXJzdCB0byBzaGFyZSB5b3VyIHRob3VnaHRzITwvcD5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgfSBAZWxzZSB7XHJcbiAgICAgICAgICBAZm9yIChyZXZpZXcgb2YgcmV2aWV3cygpOyB0cmFjayByZXZpZXcuaWQpIHtcclxuICAgICAgICAgIDxkaXZcclxuICAgICAgICAgICAgY2xhc3M9XCJiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0vNTAgcm91bmRlZC0yeGwgcC01IGJvcmRlciBib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildIHRyYW5zaXRpb24tYWxsIGhvdmVyOnNoYWRvdy1tZFwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1zdGFydCBqdXN0aWZ5LWJldHdlZW4gbWItM1wiPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtM1wiPlxyXG4gICAgICAgICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cInctMTAgaC0xMCByb3VuZGVkLWZ1bGwgYmctW3ZhcigtLWFjY2VudCldIHRleHQtd2hpdGUgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgZm9udC1ib2xkXCI+XHJcbiAgICAgICAgICAgICAgICAgIHt7IHJldmlldy51c2VyTmFtZS5jaGFyQXQoMCkudG9VcHBlckNhc2UoKSB9fVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtYm9sZCB0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXVwiPnt7IHJldmlldy51c2VyTmFtZSB9fTwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICBAaWYgKHJldmlldy5pc1ZlcmlmaWVkUHVyY2hhc2UpIHtcclxuICAgICAgICAgICAgICAgICAgICA8c3BhblxyXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJiZy1ncmVlbi0xMDAgdGV4dC1ncmVlbi03MDAgdGV4dC1bMTBweF0gdXBwZXJjYXNlIGZvbnQtZXh0cmFib2xkIHB4LTIgcHktMC41IHJvdW5kZWQtZnVsbCBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMVwiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1jaXJjbGUtY2hlY2tcIj48L2k+XHJcbiAgICAgICAgICAgICAgICAgICAgICBWZXJpZmllZCBQdXJjaGFzZVxyXG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCB0ZXh0LVt2YXIoLS1zdGFyLWNvbG9yLCAjZmZjMTA3KV0gdGV4dC1zbVwiPlxyXG4gICAgICAgICAgICAgICAgICAgIEBmb3IgKHN0YXIgb2YgWzEsMiwzLDQsNV07IHRyYWNrIHN0YXIpIHtcclxuICAgICAgICAgICAgICAgICAgICA8aSBbY2xhc3NdPVwic3RhciA8PSByZXZpZXcucmF0aW5nID8gJ2ZhLXNvbGlkIGZhLXN0YXInIDogJ2ZhLXJlZ3VsYXIgZmEtc3RhciBvcGFjaXR5LTMwJ1wiPjwvaT5cclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPHNwYW5cclxuICAgICAgICAgICAgICAgIGNsYXNzPVwidGV4dC14cyB0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIGZvbnQtbWVkaXVtIGJnLVt2YXIoLS1iZy1wcmltYXJ5KV0gcHgtMiBweS0xIHJvdW5kZWQtbGdcIj5cclxuICAgICAgICAgICAgICAgIHt7IHJldmlldy5jcmVhdGVkQXQgfCBkYXRlOidNTU0gZGQsIHl5eXknIH19XHJcbiAgICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIGxlYWRpbmctcmVsYXhlZCBwbC0xXCI+XHJcbiAgICAgICAgICAgICAgXCJ7eyByZXZpZXcuY29tbWVudCB9fVwiXHJcbiAgICAgICAgICAgIDwvcD5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgIDwvc2VjdGlvbj5cclxuICA8L21haW4+XHJcbiAgPCEtLSBSZWxhdGVkIFByb2R1Y3RzIFNlY3Rpb24gLS0+XHJcbiAgPGRpdiBjbGFzcz1cImNvbnRhaW5lciBweC0zIG14LWF1dG8gZmxleCBmbGV4LWNvbCBtdC0xMiBtZDptdC0xNlwiPlxyXG4gICAgQGlmKHJlbGF0ZWRQcm9kdWN0cygpLmxlbmd0aCA+PSAxKXtcclxuICAgIDxkaXYgY2xhc3M9XCJib3JkZXItdC0yIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gcHQtOFwiPlxyXG4gICAgICA8ZGl2IGNsYXNzPVwiZmxleCBqdXN0aWZ5LXN0YXJ0IGl0ZW1zLWNlbnRlciBnYXAtMiBtYi04XCI+XHJcbiAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1oZWFydC1jaXJjbGUtcGx1cyB0ZXh0LTJ4bCBtZDp0ZXh0LTN4bCBmb250LWV4dHJhYm9sZCB0ZXh0LVt2YXIoLS1hY2NlbnQpXVwiPjwvaT5cclxuICAgICAgICA8aDIgY2xhc3M9XCJ0ZXh0LTJ4bCBtZDp0ZXh0LTN4bCBsZzp0ZXh0LTR4bCBmb250LWV4dHJhYm9sZCBsZWFkaW5nLXRpZ2h0IHRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldXCI+UmVsYXRlZFxyXG4gICAgICAgICAgUHJvZHVjdHM8L2gyPlxyXG4gICAgICA8L2Rpdj5cclxuICAgIDwvZGl2PlxyXG4gICAgfVxyXG4gICAgPGRpdiBjbGFzcz1cImdyaWQgZ2FwLTUgbWQ6Z2FwLTYgZ3JpZC1jb2xzLTIgc206Z3JpZC1jb2xzLTMgbGc6Z3JpZC1jb2xzLTRcIj5cclxuICAgICAgQGZvciAoaXRlbSBvZiByZWxhdGVkUHJvZHVjdHMoKTsgdHJhY2sgaXRlbS5pZCApIHtcclxuICAgICAgPGFwcC1wcm9kdWN0LWNhcmQgW3Byb2R1Y3RkYXRhXT1cIml0ZW1cIiBjbGFzcz1cInctZnVsbFwiIC8+XHJcbiAgICAgIH1cclxuICAgIDwvZGl2PlxyXG4gIDwvZGl2PlxyXG48L2Rpdj4iLCJpbXBvcnQgeyBIdHRwQ2xpZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uL2h0dHAnO1xyXG5pbXBvcnQgeyBpbmplY3QsIEluamVjdGFibGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgT2JzZXJ2YWJsZSwgY2F0Y2hFcnJvciwgb2YgfSBmcm9tICdyeGpzJztcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgUmV2aWV3IHtcclxuICBpZDogbnVtYmVyO1xyXG4gIHVzZXJJZDogc3RyaW5nO1xyXG4gIHVzZXJOYW1lOiBzdHJpbmc7XHJcbiAgcHJvZHVjdElkOiBudW1iZXI7XHJcbiAgcmF0aW5nOiBudW1iZXI7XHJcbiAgY29tbWVudDogc3RyaW5nO1xyXG4gIGNyZWF0ZWRBdDogc3RyaW5nO1xyXG4gIGlzVmVyaWZpZWRQdXJjaGFzZTogYm9vbGVhbjtcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBDcmVhdGVSZXZpZXdEVE8ge1xyXG4gIHByb2R1Y3RJZDogbnVtYmVyO1xyXG4gIHJhdGluZzogbnVtYmVyO1xyXG4gIGNvbW1lbnQ6IHN0cmluZztcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBSZXZpZXdTdGF0dXMge1xyXG4gIGNhblJldmlldzogYm9vbGVhbjtcclxuICBtZXNzYWdlOiBzdHJpbmc7XHJcbiAgaXNWZXJpZmllZFB1cmNoYXNlOiBib29sZWFuO1xyXG59XHJcblxyXG5ASW5qZWN0YWJsZSh7XHJcbiAgcHJvdmlkZWRJbjogJ3Jvb3QnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgUmV2aWV3U2VydiB7XHJcbiAgcHJpdmF0ZSBhcGlkYXRhID0gJ2h0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi9hcGkvUmV2aWV3cyc7XHJcbiAgaHR0cCA9IGluamVjdChIdHRwQ2xpZW50KTtcclxuXHJcbiAgcHJpdmF0ZSBnZXRBdXRoSGVhZGVycygpIHtcclxuICAgIGNvbnN0IHRva2VuID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3Rva2VuJykgfHwgXHJcbiAgICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd1c2VyVG9rZW4nKSB8fCBcclxuICAgICAgICAgICAgICAgICAgbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ1Rva2VuJyk7XHJcbiAgICBcclxuICAgIGxldCBjbGVhblRva2VuID0gdG9rZW47XHJcbiAgICBpZiAoY2xlYW5Ub2tlbiAmJiBjbGVhblRva2VuLnN0YXJ0c1dpdGgoJ1wiJykgJiYgY2xlYW5Ub2tlbi5lbmRzV2l0aCgnXCInKSkge1xyXG4gICAgICBjbGVhblRva2VuID0gY2xlYW5Ub2tlbi5zbGljZSgxLCAtMSk7XHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgICdBdXRob3JpemF0aW9uJzogYEJlYXJlciAke2NsZWFuVG9rZW4gfHwgJyd9YFxyXG4gICAgICB9XHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgZ2V0UHJvZHVjdFJldmlld3MocHJvZHVjdElkOiBudW1iZXIpOiBPYnNlcnZhYmxlPFJldmlld1tdPiB7XHJcbiAgICByZXR1cm4gdGhpcy5odHRwLmdldDxSZXZpZXdbXT4oYCR7dGhpcy5hcGlkYXRhfS9wcm9kdWN0LyR7cHJvZHVjdElkfWApLnBpcGUoXHJcbiAgICAgIGNhdGNoRXJyb3IoKGVycikgPT4ge1xyXG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ0NSSVRJQ0FMOiBQcm9kdWN0IHJldmlldyBlcnJvciBib2R5OicsIGVyci5lcnJvcik7XHJcbiAgICAgICAgcmV0dXJuIG9mKFtdKTtcclxuICAgICAgfSlcclxuICAgICk7XHJcbiAgfVxyXG5cclxuICBnZXRSZXZpZXdTdGF0dXMocHJvZHVjdElkOiBudW1iZXIpOiBPYnNlcnZhYmxlPFJldmlld1N0YXR1cz4ge1xyXG4gICAgcmV0dXJuIHRoaXMuaHR0cC5nZXQ8UmV2aWV3U3RhdHVzPihgJHt0aGlzLmFwaWRhdGF9L3N0YXR1cy8ke3Byb2R1Y3RJZH1gLCB0aGlzLmdldEF1dGhIZWFkZXJzKCkpLnBpcGUoXHJcbiAgICAgIGNhdGNoRXJyb3IoKGVycikgPT4ge1xyXG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ0NSSVRJQ0FMOiBSZXZpZXcgc3RhdHVzIGVycm9yIGJvZHk6JywgZXJyLmVycm9yKTtcclxuICAgICAgICByZXR1cm4gb2YoeyBjYW5SZXZpZXc6IGZhbHNlLCBtZXNzYWdlOiAnQ291bGQgbm90IHZlcmlmeSBwdXJjaGFzZSBzdGF0dXMuJywgaXNWZXJpZmllZFB1cmNoYXNlOiBmYWxzZSB9KTtcclxuICAgICAgfSlcclxuICAgICk7XHJcbiAgfVxyXG5cclxuICBhZGRSZXZpZXcoZHRvOiBDcmVhdGVSZXZpZXdEVE8pOiBPYnNlcnZhYmxlPFJldmlldyB8IG51bGw+IHtcclxuICAgIHJldHVybiB0aGlzLmh0dHAucG9zdDxSZXZpZXc+KHRoaXMuYXBpZGF0YSwgZHRvLCB0aGlzLmdldEF1dGhIZWFkZXJzKCkpLnBpcGUoXHJcbiAgICAgIGNhdGNoRXJyb3IoKGVycikgPT4ge1xyXG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm9yIGFkZGluZyByZXZpZXc6JywgZXJyKTtcclxuICAgICAgICBhbGVydChlcnIuZXJyb3I/Lm1lc3NhZ2UgfHwgJ0ZhaWxlZCB0byBhZGQgcmV2aWV3Jyk7XHJcbiAgICAgICAgcmV0dXJuIG9mKG51bGwpO1xyXG4gICAgICB9KVxyXG4gICAgKTtcclxuICB9XHJcbn1cclxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBpbmplY3QsIHNpZ25hbCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBSb3V0ZXJMaW5rIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuaW1wb3J0IHsgSGVyb0Jhbm5lciB9IGZyb20gJy4vaGVyby1iYW5uZXIvaGVyby1iYW5uZXInO1xyXG5pbXBvcnQgeyBGZWF0dXJlU2VjdGlvbiB9IGZyb20gJy4vZmVhdHVyZS1zZWN0aW9uL2ZlYXR1cmUtc2VjdGlvbic7XHJcbmltcG9ydCB7IEhvbWVTZXJ2IH0gZnJvbSAnLi4vLi4vLi4vc2VydmljZXMvaG9tZS1zZXJ2JztcclxuaW1wb3J0IHsgQ2F0ZWdvcnksIEhvbWV0cyB9IGZyb20gJy4uLy4uLy4uL3R5cGVzL0hvbWV0cyc7XHJcbmltcG9ydCB7IEJyYW5jaGVzIH0gZnJvbSAnLi9icmFuY2hlcy9icmFuY2hlcyc7XHJcbmltcG9ydCB7IEJhbm5lciB9IGZyb20gJy4vYmFubmVyL2Jhbm5lcic7XHJcbmltcG9ydCB7IENhdGVnb3JpZXNTZWN0aW9uIH0gZnJvbSAnLi9jYXRlZ29yaWVzLXNlY3Rpb24vY2F0ZWdvcmllcy1zZWN0aW9uJztcclxuaW1wb3J0IHsgQ2F0ZWdvcmllc1Byb2R1Y3RzU2VjdGlvbiB9IGZyb20gJy4vY2F0ZWdvcmllcy1wcm9kdWN0cy1zZWN0aW9uL2NhdGVnb3JpZXMtcHJvZHVjdHMtc2VjdGlvbic7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ2FwcC1ob21lJyxcclxuICBpbXBvcnRzOiBbXHJcbiAgICBIZXJvQmFubmVyLFxyXG4gICAgRmVhdHVyZVNlY3Rpb24sXHJcbiAgICBCcmFuY2hlcyxcclxuICAgIEJhbm5lcixcclxuICAgIENhdGVnb3JpZXNTZWN0aW9uLFxyXG4gICAgQ2F0ZWdvcmllc1Byb2R1Y3RzU2VjdGlvbixcclxuICAgIFJvdXRlckxpbmssXHJcbiAgXSxcclxuICB0ZW1wbGF0ZVVybDogJy4vaG9tZS5odG1sJyxcclxuICBzdHlsZVVybDogJy4vaG9tZS5jc3MnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgSG9tZSB7XHJcbiAgaG9tZVNlcnYgPSBpbmplY3QoSG9tZVNlcnYpO1xyXG4gIGNhdGVnb3JpZXMgPSBzaWduYWw8Q2F0ZWdvcnlbXT4oW10pO1xyXG5cclxuICAvLyBMb2FkIGNhdGVnb3JpZXMgZm9yIHRoZSBjYXRlZ29yaWVzLXNlY3Rpb24gY29tcG9uZW50XHJcbiAgaG9tZURhdGEgPSB0aGlzLmhvbWVTZXJ2LmdldEhvbWVEYXRhKCkuc3Vic2NyaWJlKChyZXM6IEhvbWV0cykgPT4ge1xyXG4gICAgdGhpcy5jYXRlZ29yaWVzLnNldChyZXMuY2F0ZWdvcmllcyk7XHJcbiAgfSk7XHJcbn1cclxuIiwiICA8IS0tIE1haW4gU2xpZGVyIChIZXJvIEJhbm5lcikgLS0+XHJcbiAgPGFwcC1iYW5uZXIgLz5cclxuICBcclxuICA8IS0tIEJyYW5jaGVzIFNlY3Rpb24gLS0+XHJcbiAgPCEtLSA8YXBwLWJyYW5jaGVzIC8+IC0tPlxyXG4gIFxyXG4gIDwhLS0gQ2F0ZWdvcmllcyBMaW5rcyBTZWN0aW9uIC0tPlxyXG4gIDxhcHAtY2F0ZWdvcmllcy1zZWN0aW9uIC8+XHJcbiAgXHJcbiAgPCEtLSBDYXRlZ29yaWVzIHdpdGggUHJvZHVjdHMgYW5kIE1pZGRsZSBCYW5uZXJzIFNlY3Rpb24gKE1peGVkIExheW91dCkgLS0+XHJcbiAgPGFwcC1jYXRlZ29yaWVzLXByb2R1Y3RzLXNlY3Rpb24gLz5cclxuICBcclxuICA8IS0tIEdldCBQZXJzb25hbGl6ZWQgUHJvZHVjdCBSZWNvbW1lbmRhdGlvbnMgU2VjdGlvbiAtLT5cclxuICA8ZGl2IGNsYXNzPVwiY29udGFpbmVyIHB4LTMgbXgtYXV0byBteS0xMCBtZDpteS0xNlwiPlxyXG4gICAgPGRpdiBjbGFzcz1cImJnLWdyYWRpZW50LXRvLXIgZnJvbS1bdmFyKC0tcHJpbWFyeSldIHZpYS1bdmFyKC0tbmV1dHJhbCldIHRvLVt2YXIoLS1wcmltYXJ5KV0gcm91bmRlZC14bCBtZDpyb3VuZGVkLTJ4bCBwLTYgbWQ6cC04IHRleHQtd2hpdGUgdGV4dC1jZW50ZXIgc2hhZG93LTJ4bCBib3JkZXItMiBib3JkZXItW3ZhcigtLWFjY2VudCldLzMwIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTUwMCBob3ZlcjpzaGFkb3ctM3hsIHRyYW5zZm9ybSBob3ZlcjpzY2FsZS1bMS4wMl1cIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7IGJveC1zaGFkb3c6IDAgMjBweCA1MHB4IHZhcigtLXNoYWRvdy14bCk7XCI+XHJcbiAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLW1hZ2ljIHRleHQtNHhsIG1kOnRleHQtNXhsIHRleHQtW3ZhcigtLWhpZ2hsaWdodCldIG1iLTQgYW5pbWF0ZS1ib3VuY2VcIiBzdHlsZT1cImFuaW1hdGlvbjogYm91bmNlIDJzIGN1YmljLWJlemllcigwLjY4LCAtMC41NSwgMC4yNjUsIDEuNTUpIGluZmluaXRlO1wiPjwvaT5cclxuICAgICAgPGgyIGNsYXNzPVwidGV4dC0yeGwgbWQ6dGV4dC0zeGwgZm9udC1ib2xkIG1iLTNcIj5HZXQgUGVyc29uYWxpemVkIFByb2R1Y3QgUmVjb21tZW5kYXRpb25zPC9oMj5cclxuICAgICAgPHAgY2xhc3M9XCJtYi02IHRleHQtd2hpdGUvOTBcIj5UZWxsIHVzIGFib3V0IHlvdXIgc2tpbiB0eXBlIGFuZCBjb25jZXJucywgYW5kIHdlJ2xsIHJlY29tbWVuZCB0aGUgcGVyZmVjdCBwcm9kdWN0cyBmb3IgeW91ITwvcD5cclxuICAgICAgPGEgcm91dGVyTGluaz1cIi9yZWNvbW1lbmRhdGlvblwiIGNsYXNzPVwiaW5saW5lLWJsb2NrIGJnLVt2YXIoLS1hY2NlbnQpXSBob3ZlcjpiZy1bdmFyKC0taGlnaGxpZ2h0KV0gdGV4dC13aGl0ZSBweC04IHB5LTMgcm91bmRlZC1sZyBmb250LXNlbWlib2xkIHRyYW5zZm9ybSBob3ZlcjpzY2FsZS0xMTAgc2hhZG93LWxnIGhvdmVyOnNoYWRvdy0yeGxcIiBzdHlsZT1cInRyYW5zaXRpb246IGFsbCAwLjRzIGN1YmljLWJlemllcigwLjY4LCAtMC41NSwgMC4yNjUsIDEuNTUpO1wiPlxyXG4gICAgICAgIEdldCBSZWNvbW1lbmRhdGlvbnMgPGkgY2xhc3M9XCJmYXMgZmEtYXJyb3ctcmlnaHQgbWwtMlwiPjwvaT5cclxuICAgICAgPC9hPlxyXG4gICAgPC9kaXY+XHJcbiAgPC9kaXY+XHJcblxyXG4gIDwhLS0gQWRkaXRpb25hbCBTZWN0aW9ucyAoT3B0aW9uYWwgLSBjYW4gYmUgcmVtb3ZlZCBpZiBub3QgbmVlZGVkKSAtLT5cclxuICA8YXBwLWhlcm8tYmFubmVyIC8+XHJcbiAgPGJyIC8+XHJcbiAgPGFwcC1mZWF0dXJlLXNlY3Rpb24gLz5cclxuIiwiaW1wb3J0IHsgQ29tcG9uZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IFJvdXRlckxpbmsgfSBmcm9tIFwiQGFuZ3VsYXIvcm91dGVyXCI7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ2FwcC1oZXJvLWJhbm5lcicsXHJcbiAgaW1wb3J0czogW1JvdXRlckxpbmtdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9oZXJvLWJhbm5lci5odG1sJyxcclxuICBzdHlsZVVybDogJy4vaGVyby1iYW5uZXIuY3NzJyxcclxufSlcclxuZXhwb3J0IGNsYXNzIEhlcm9CYW5uZXIge1xyXG5cclxufVxyXG4iLCI8c2VjdGlvbiBjbGFzcz1cImJnLWdyYWRpZW50LXRvLWJyIGZyb20tW3ZhcigtLXNlY29uZGFyeSldIHZpYS1bdmFyKC0tYmFja2dyb3VuZCldIHRvLVt2YXIoLS1zZWNvbmRhcnkpXSBkYXJrOmZyb20tW3ZhcigtLXByaW1hcnkpXSBkYXJrOnZpYS1bdmFyKC0tbmV1dHJhbCldIGRhcms6dG8tW3ZhcigtLXByaW1hcnkpXSBweS0xMiBtZDpweS0xNiBsZzpweS0yMCB0ZXh0LXdoaXRlIHJlbGF0aXZlIG92ZXJmbG93LWhpZGRlbiB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi01MDBcIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCI+XHJcbiAgPGRpdiBjbGFzcz1cImNvbnRhaW5lciBteC1hdXRvIHB4LTRcIj5cclxuICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGxnOmZsZXgtcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLTggbWF4LXctNnhsIG14LWF1dG9cIj5cclxuICAgICAgXHJcbiAgICAgIDxkaXYgY2xhc3M9XCJsZzp3LTEvMiBzcGFjZS15LTZcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwiaW5saW5lLWZsZXggaXRlbXMtY2VudGVyIGdhcC0yIGJnLXdoaXRlLzIwIGJhY2tkcm9wLWJsdXItc20gYm9yZGVyIGJvcmRlci13aGl0ZS8zMCByb3VuZGVkLWZ1bGwgcHgtNCBweS0yIHNoYWRvdy1sZ1wiPlxyXG4gICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtdHJ1Y2sgdGV4dC1bdmFyKC0taGlnaGxpZ2h0KV1cIj48L2k+XHJcbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtc20gZm9udC1zZW1pYm9sZFwiPkZyZWUgRGVsaXZlcnkgb24gT3JkZXJzIE92ZXIgMjAwIEVHUDwvc3Bhbj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgICBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwic3BhY2UteS00XCI+XHJcbiAgICAgICAgICA8aDEgY2xhc3M9XCJ0ZXh0LTN4bCBtZDp0ZXh0LTR4bCBsZzp0ZXh0LTV4bCBmb250LWJvbGQgbGVhZGluZy10aWdodFwiPlxyXG4gICAgICAgICAgICBHZXQgWW91ciBNZWRpY2luZXM8YnI+XHJcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1bdmFyKC0taGlnaGxpZ2h0KV1cIj5EZWxpdmVyZWQgdG8gWW91ciBEb29yc3RlcDwvc3Bhbj5cclxuICAgICAgICAgIDwvaDE+XHJcbiAgICAgICAgICBcclxuICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1sZyB0ZXh0LXdoaXRlLzkwIGxlYWRpbmctcmVsYXhlZFwiPlxyXG4gICAgICAgICAgICBZb3VyIHRydXN0ZWQgcGhhcm1hY3kgcGFydG5lciBmb3IgYWxsIGhlYWx0aGNhcmUgbmVlZHMuPGJyPlxyXG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtbWVkaXVtXCI+RmFzdCwgcmVsaWFibGUsIGFuZCBjb252ZW5pZW50Ljwvc3Bhbj5cclxuICAgICAgICAgIDwvcD5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgICBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LWNvbCBzbTpmbGV4LXJvdyBnYXAtNCBwdC00IFwiPlxyXG4gICAgICAgICAgPGJ1dHRvbiBcclxuICAgICAgICAgICAgY2xhc3M9XCJiZy1bdmFyKC0tcHJpbWFyeSldIHRleHQtd2hpdGUgaG92ZXI6YmctW3ZhcigtLWFjY2VudCldIGhvdmVyOnNoYWRvdy14bCBweC04IHB5LTMgcm91bmRlZC1sZyBmb250LXNlbWlib2xkIHNoYWRvdy1sZyB0cmFuc2Zvcm0gaG92ZXI6c2NhbGUtMTA1XCJcclxuICAgICAgICAgICAgcm91dGVyTGluaz1cIi9wcm9kdWN0c1wiXHJcbiAgICAgICAgICAgIHN0eWxlPVwidHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuNjgsIC0wLjU1LCAwLjI2NSwgMS41NSk7XCI+XHJcbiAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLXNob3BwaW5nLWJhZyBtci0yXCI+PC9pPlN0YXJ0IFNob3BwaW5nXHJcbiAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgIDxidXR0b24gXHJcbiAgICAgICAgICAgIGNsYXNzPVwiYm9yZGVyLTIgYm9yZGVyLXdoaXRlIHRleHQtd2hpdGUgaG92ZXI6Ymctd2hpdGUgaG92ZXI6dGV4dC1bdmFyKC0tcHJpbWFyeSldIHB4LTggcHktMyByb3VuZGVkLWxnIGZvbnQtc2VtaWJvbGQgdHJhbnNmb3JtIGhvdmVyOnNjYWxlLTEwNSBzaGFkb3ctbWRcIlxyXG4gICAgICAgICAgICBbcm91dGVyTGlua109XCInL2Fib3V0J1wiXHJcbiAgICAgICAgICAgIHN0eWxlPVwidHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuNjgsIC0wLjU1LCAwLjI2NSwgMS41NSk7XCI+XHJcbiAgICAgICAgICAgIExlYXJuIE1vcmUgPGkgY2xhc3M9XCJmYXMgZmEtYXJyb3ctcmlnaHQgbWwtMlwiPjwvaT5cclxuICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgICAgXHJcbiAgICAgIDxkaXYgY2xhc3M9XCJsZzp3LTEvMiBmbGV4IGp1c3RpZnktY2VudGVyXCI+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImJnLXdoaXRlLzEwIGJhY2tkcm9wLWJsdXItbWQgcm91bmRlZC0yeGwgcC04IG1kOnAtMTIgYm9yZGVyLTIgYm9yZGVyLXdoaXRlLzMwIHNoYWRvdy0yeGwgdHJhbnNmb3JtIGhvdmVyOnNjYWxlLTEwNSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDBcIj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBzcGFjZS15LTRcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJnLVt2YXIoLS1hY2NlbnQpXS8yMCByb3VuZGVkLWZ1bGwgcC02IGJvcmRlci0yIGJvcmRlci1bdmFyKC0taGlnaGxpZ2h0KV0vNTBcIj5cclxuICAgICAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS1oZWFydGJlYXQgdGV4dC01eGwgbWQ6dGV4dC02eGwgdGV4dC1bdmFyKC0taGlnaGxpZ2h0KV1cIj48L2k+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jZW50ZXJcIj5cclxuICAgICAgICAgICAgICA8cCBjbGFzcz1cInRleHQteGwgbWQ6dGV4dC0yeGwgZm9udC1zZW1pYm9sZFwiPkhlYWx0aGNhcmUgUHJvZHVjdHM8L3A+XHJcbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LXdoaXRlLzkwIHRleHQtc20gbWQ6dGV4dC1iYXNlIG10LTJcIj5NZWRpY2luZXMg4oCiIFZpdGFtaW5zIOKAoiBTdXBwbGVtZW50czwvcD5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIFxyXG4gICAgPC9kaXY+XHJcbiAgPC9kaXY+XHJcbjwvc2VjdGlvbj4iLCJpbXBvcnQgeyBDb21wb25lbnQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnYXBwLWZlYXR1cmUtc2VjdGlvbicsXHJcbiAgaW1wb3J0czogW10sXHJcbiAgdGVtcGxhdGVVcmw6ICcuL2ZlYXR1cmUtc2VjdGlvbi5odG1sJyxcclxuICBzdHlsZVVybDogJy4vZmVhdHVyZS1zZWN0aW9uLmNzcycsXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBGZWF0dXJlU2VjdGlvbiB7XHJcblxyXG59XHJcbiIsIjxzZWN0aW9uIGNsYXNzPVwicHktMTIgbWQ6cHktMTYgYmctZ3JhZGllbnQtdG8tYnIgZnJvbS1bdmFyKC0tc2Vjb25kYXJ5KV0vMzAgdG8tW3ZhcigtLWJnLXByaW1hcnkpXSBkYXJrOmZyb20tW3ZhcigtLWJnLXNlY29uZGFyeSldIGRhcms6dG8tW3ZhcigtLWJnLXByaW1hcnkpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi01MDBcIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCI+XHJcbiAgPGRpdiBjbGFzcz1cImNvbnRhaW5lciBteC1hdXRvIHB4LTRcIj5cclxuICAgIDxkaXYgY2xhc3M9XCJncmlkIGdyaWQtY29scy0xIHNtOmdyaWQtY29scy0yIGxnOmdyaWQtY29scy00IGdhcC02IG1kOmdhcC04XCI+XHJcbiAgICAgIFxyXG4gICAgICA8ZGl2IGNsYXNzPVwiYmctW3ZhcigtLWJnLWNhcmQpXSBwLTYgbWQ6cC04IHJvdW5kZWQteGwgc2hhZG93LWxnIGhvdmVyOnNoYWRvdy0yeGwgdGV4dC1jZW50ZXIgYm9yZGVyLTIgYm9yZGVyLVt2YXIoLS1ib3JkZXItY29sb3IpXSB0cmFuc2Zvcm0gaG92ZXI6c2NhbGUtMTEwIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTQwMFwiIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2UtYm91bmNlKTsgYm94LXNoYWRvdzogMCA4cHggMjBweCB2YXIoLS1zaGFkb3ctbWQpO1wiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ3LTE2IGgtMTYgYmctZ3JhZGllbnQtdG8tYnIgZnJvbS1bdmFyKC0tYWNjZW50KV0gdG8tW3ZhcigtLWhpZ2hsaWdodCldIHJvdW5kZWQtZnVsbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBteC1hdXRvIG1iLTQgc2hhZG93LWxnIHRyYW5zZm9ybSBncm91cC1ob3Zlcjpyb3RhdGUtMTIgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tNDAwXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1lbGFzdGljKTtcIj5cclxuICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLXNoaWVsZC1hbHQgdGV4dC13aGl0ZSB0ZXh0LXhsXCI+PC9pPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDxoMyBjbGFzcz1cImZvbnQtc2VtaWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gbWItMiB0ZXh0LWxnXCI+TGljZW5zZWQgUGhhcm1hY3k8L2gzPlxyXG4gICAgICAgIDxwIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSB0ZXh0LXNtXCI+TU9IIENlcnRpZmllZCBmb3IgeW91ciBzYWZldHk8L3A+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgICBcclxuICAgICAgPGRpdiBjbGFzcz1cImJnLVt2YXIoLS1iZy1jYXJkKV0gcC02IG1kOnAtOCByb3VuZGVkLXhsIHNoYWRvdy1sZyBob3ZlcjpzaGFkb3ctMnhsIHRleHQtY2VudGVyIGJvcmRlci0yIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gdHJhbnNmb3JtIGhvdmVyOnNjYWxlLTExMCB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi00MDBcIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLWJvdW5jZSk7IGJveC1zaGFkb3c6IDAgOHB4IDIwcHggdmFyKC0tc2hhZG93LW1kKTtcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwidy0xNiBoLTE2IGJnLWdyYWRpZW50LXRvLWJyIGZyb20tW3ZhcigtLWFjY2VudCldIHRvLVt2YXIoLS1oaWdobGlnaHQpXSByb3VuZGVkLWZ1bGwgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgbXgtYXV0byBtYi00IHNoYWRvdy1sZyB0cmFuc2Zvcm0gZ3JvdXAtaG92ZXI6cm90YXRlLTEyIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTQwMFwiIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2UtZWxhc3RpYyk7XCI+XHJcbiAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS1zaGlwcGluZy1mYXN0IHRleHQtd2hpdGUgdGV4dC14bFwiPjwvaT5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8aDMgY2xhc3M9XCJmb250LXNlbWlib2xkIHRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIG1iLTIgdGV4dC1sZ1wiPkZhc3QgRGVsaXZlcnk8L2gzPlxyXG4gICAgICAgIDxwIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSB0ZXh0LXNtXCI+U2FtZSBkYXkgZGVsaXZlcnkgYXZhaWxhYmxlPC9wPlxyXG4gICAgICA8L2Rpdj5cclxuICAgICAgXHJcbiAgICAgIDxkaXYgY2xhc3M9XCJiZy1bdmFyKC0tYmctY2FyZCldIHAtNiBtZDpwLTggcm91bmRlZC14bCBzaGFkb3ctbGcgaG92ZXI6c2hhZG93LTJ4bCB0ZXh0LWNlbnRlciBib3JkZXItMiBib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildIHRyYW5zZm9ybSBob3ZlcjpzY2FsZS0xMTAgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tNDAwXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1ib3VuY2UpOyBib3gtc2hhZG93OiAwIDhweCAyMHB4IHZhcigtLXNoYWRvdy1tZCk7XCI+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cInctMTYgaC0xNiBiZy1ncmFkaWVudC10by1iciBmcm9tLVt2YXIoLS1hY2NlbnQpXSB0by1bdmFyKC0taGlnaGxpZ2h0KV0gcm91bmRlZC1mdWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIG14LWF1dG8gbWItNCBzaGFkb3ctbGcgdHJhbnNmb3JtIGdyb3VwLWhvdmVyOnJvdGF0ZS0xMiB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi00MDBcIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLWVsYXN0aWMpO1wiPlxyXG4gICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtbG9jayB0ZXh0LXdoaXRlIHRleHQteGxcIj48L2k+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPGgzIGNsYXNzPVwiZm9udC1zZW1pYm9sZCB0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXSBtYi0yIHRleHQtbGdcIj5TZWN1cmUgUGF5bWVudDwvaDM+XHJcbiAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIHRleHQtc21cIj4xMDAlIHNlY3VyZSBjaGVja291dDwvcD5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIFxyXG4gICAgICA8ZGl2IGNsYXNzPVwiYmctW3ZhcigtLWJnLWNhcmQpXSBwLTYgbWQ6cC04IHJvdW5kZWQteGwgc2hhZG93LWxnIGhvdmVyOnNoYWRvdy0yeGwgdGV4dC1jZW50ZXIgYm9yZGVyLTIgYm9yZGVyLVt2YXIoLS1ib3JkZXItY29sb3IpXSB0cmFuc2Zvcm0gaG92ZXI6c2NhbGUtMTEwIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTQwMFwiIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2UtYm91bmNlKTsgYm94LXNoYWRvdzogMCA4cHggMjBweCB2YXIoLS1zaGFkb3ctbWQpO1wiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ3LTE2IGgtMTYgYmctZ3JhZGllbnQtdG8tYnIgZnJvbS1bdmFyKC0tYWNjZW50KV0gdG8tW3ZhcigtLWhpZ2hsaWdodCldIHJvdW5kZWQtZnVsbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBteC1hdXRvIG1iLTQgc2hhZG93LWxnIHRyYW5zZm9ybSBncm91cC1ob3Zlcjpyb3RhdGUtMTIgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tNDAwXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1lbGFzdGljKTtcIj5cclxuICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWhlYWRzZXQgdGV4dC13aGl0ZSB0ZXh0LXhsXCI+PC9pPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDxoMyBjbGFzcz1cImZvbnQtc2VtaWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gbWItMiB0ZXh0LWxnXCI+MjQvNyBTdXBwb3J0PC9oMz5cclxuICAgICAgICA8cCBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV0gdGV4dC1zbVwiPkFsd2F5cyBoZXJlIHRvIGhlbHA8L3A+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgICBcclxuICAgIDwvZGl2PlxyXG4gIDwvZGl2PlxyXG48L3NlY3Rpb24+XHJcbiIsImltcG9ydCB7IENvbXBvbmVudCwgaW5qZWN0LCBzaWduYWwgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgSG9tZVNlcnYgfSBmcm9tICcuLi8uLi8uLi8uLi9zZXJ2aWNlcy9ob21lLXNlcnYnO1xyXG5pbXBvcnQgeyBDYXRlZ29yeSB9IGZyb20gJy4uLy4uLy4uLy4uL3R5cGVzL0hvbWV0cyc7XHJcbmltcG9ydCB7IEJyYW5jaFNlcnYgfSBmcm9tICcuLi8uLi8uLi8uLi9zZXJ2aWNlcy9icmFuY2gtc2Vydic7XHJcbmltcG9ydCB7IEJyYW5jaGVzVHMgfSBmcm9tICcuLi8uLi8uLi8uLi90eXBlcy9icmFuY2hlcyc7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ2FwcC1icmFuY2hlcycsXHJcbiAgaW1wb3J0czogW10sXHJcbiAgdGVtcGxhdGVVcmw6ICcuL2JyYW5jaGVzLmh0bWwnLFxyXG4gIHN0eWxlVXJsOiAnLi9icmFuY2hlcy5jc3MnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgQnJhbmNoZXMge1xyXG4gIGhvbWVTZXJ2ID0gaW5qZWN0KEhvbWVTZXJ2KTtcclxuICBicmFuY2hTZXJ2ID0gaW5qZWN0KEJyYW5jaFNlcnYpO1xyXG4gIGJyYW5jZXMgPSBzaWduYWw8QnJhbmNoZXNUc1tdPihbXSk7XHJcbiAgY2F0ZWdvcmllcyA9IHNpZ25hbDxDYXRlZ29yeVtdPihbXSk7XHJcbiAgZ2V0Q2F0ZWdvcmllcyA9IHRoaXMuaG9tZVNlcnYuZ2V0SG9tZURhdGEoKS5zdWJzY3JpYmUoKHJlcykgPT4ge1xyXG4gICAgLy8gRmlsdGVyIG91dCBjYXRlZ29yaWVzIHdpdGhvdXQgaW1hZ2VVcmxcclxuICAgIGNvbnN0IGNhdGVnb3JpZXNXaXRoSW1hZ2VzID0gKHJlcy5jYXRlZ29yaWVzIHx8IFtdKS5maWx0ZXIoXHJcbiAgICAgIChjYXRlZ29yeSkgPT4gY2F0ZWdvcnkuaW1hZ2VVcmwgJiYgY2F0ZWdvcnkuaW1hZ2VVcmwudHJpbSgpICE9PSAnJ1xyXG4gICAgKTtcclxuICAgIHRoaXMuY2F0ZWdvcmllcy5zZXQoY2F0ZWdvcmllc1dpdGhJbWFnZXMpO1xyXG4gIH0pO1xyXG4gIGdldEJyYW5jaGVzID0gdGhpcy5icmFuY2hTZXJ2LmdldEJyYW5jaGVzKCkuc3Vic2NyaWJlKChyZXMpID0+IHtcclxuICAgIHRoaXMuYnJhbmNlcy5zZXQocmVzKTtcclxuICB9KTtcclxufVxyXG4iLCI8ZGl2IGNsYXNzPVwiY29udGFpbmVyIHB4LTMgbXgtYXV0b1wiPlxyXG4gIDxmb3JtIGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1lbmQgXCI+XHJcbiAgICA8bGFiZWwgY2xhc3M9XCJ0ZXh0LW5vd3JhcFwiPlNlbGVjdCBCcmFuY2g8L2xhYmVsPlxyXG4gICAgPHNlbGVjdCBpZD1cIiBjb3VudHJpZXNcIiBjbGFzcz1cIiBibG9jayBweC0zIHB5LTMgb3V0bGluZS1ub25lIHRleHQtYmx1ZS04MDBcIj5cclxuICAgICAgPG9wdGlvbiBzZWxlY3RlZD5DaG9vc2UgYnJhbmNlczwvb3B0aW9uPlxyXG4gICAgICBAZm9yKGJyYW5jaCBvZiBicmFuY2VzKCk7IHRyYWNrICRpbmRleCl7XHJcbiAgICAgIDxvcHRpb24gdmFsdWU9XCJ7e2JyYW5jaC5pZH19XCI+e3ticmFuY2gubmFtZX19PC9vcHRpb24+XHJcbiAgICAgIH1cclxuICAgIDwvc2VsZWN0PlxyXG4gIDwvZm9ybT5cclxuPC9kaXY+XHJcbiIsImltcG9ydCB7IENvbXBvbmVudCwgaW5qZWN0LCBzaWduYWwsIEFmdGVyVmlld0luaXQsIENoYW5nZURldGVjdG9yUmVmIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IEhvbWVTZXJ2IH0gZnJvbSAnLi4vLi4vLi4vLi4vc2VydmljZXMvaG9tZS1zZXJ2JztcclxuaW1wb3J0IHsgQmFubmVyVHMgfSBmcm9tICcuLi8uLi8uLi8uLi90eXBlcy9Ib21ldHMnO1xyXG5pbXBvcnQgeyBOZ0NsYXNzIH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnYXBwLWJhbm5lcicsXHJcbiAgaW1wb3J0czogW05nQ2xhc3NdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9iYW5uZXIuaHRtbCcsXHJcbiAgc3R5bGVVcmw6ICcuL2Jhbm5lci5jc3MnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgQmFubmVyIGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XHJcbiAgaG9tZVNlcnYgPSBpbmplY3QoSG9tZVNlcnYpO1xyXG4gIHByaXZhdGUgY2RyID0gaW5qZWN0KENoYW5nZURldGVjdG9yUmVmKTtcclxuICBiYW5uZXJzID0gc2lnbmFsPEJhbm5lclRzW10+KFtdKTtcclxuICBiYW5uZXJsZW5ndGggPSBzaWduYWw8bnVtYmVyPigwKTtcclxuXHJcbiAgY3VycmVudFNsaWRlID0gc2lnbmFsPG51bWJlcj4oMCk7XHJcbiAgYXV0b3BsYXlJbnRlcnZhbDogYW55O1xyXG5cclxuICBuZ09uSW5pdCgpIHtcclxuICAgIHRoaXMuaG9tZVNlcnYuZ2V0SG9tZURhdGEoKS5zdWJzY3JpYmUoe1xyXG4gICAgICBuZXh0OiAocmVzKSA9PiB7XHJcbiAgICAgICAgLy8gRmlsdGVyIGJhbm5lcnMgdG8gb25seSBzaG93IFwiTWFpblwiIHR5cGUgKGJhY2tlbmQgc2hvdWxkIGFscmVhZHkgZmlsdGVyLCBidXQgZG91YmxlLWNoZWNrKVxyXG4gICAgICAgIGNvbnN0IHJlc2Jhbm5lcnMgPSByZXMuYmFubmVycz8uZmlsdGVyKChiYW5uZXI6IEJhbm5lclRzKSA9PiAhYmFubmVyLnR5cGUgfHwgYmFubmVyLnR5cGUgPT09ICdNYWluJykgfHwgW107XHJcbiAgICAgICAgdGhpcy5iYW5uZXJzLnNldChyZXNiYW5uZXJzKTtcclxuICAgICAgICBjb25zdCBsZW5ndGggPSByZXNiYW5uZXJzLmxlbmd0aDtcclxuICAgICAgICB0aGlzLmJhbm5lcmxlbmd0aC5zZXQobGVuZ3RoKTtcclxuICAgICAgICBcclxuICAgICAgICAvLyBSZXNldCBjdXJyZW50U2xpZGUgaWYgaXQncyBvdXQgb2YgYm91bmRzXHJcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudFNsaWRlKCkgPj0gbGVuZ3RoICYmIGxlbmd0aCA+IDApIHtcclxuICAgICAgICAgIHRoaXMuY3VycmVudFNsaWRlLnNldCgwKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLy8gUHJlbG9hZCBuZXh0IGltYWdlKHMpIHRvIGVuc3VyZSBzbW9vdGggdHJhbnNpdGlvbnNcclxuICAgICAgICBpZiAobGVuZ3RoID4gMSkge1xyXG4gICAgICAgICAgdGhpcy5wcmVsb2FkQmFubmVySW1hZ2VzKHJlc2Jhbm5lcnMpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBcclxuICAgICAgICAvLyBPbmx5IHN0YXJ0IGF1dG9wbGF5IGlmIHdlIGhhdmUgYmFubmVyc1xyXG4gICAgICAgIGlmIChsZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICB0aGlzLnN0b3BBdXRvcGxheSgpOyAvLyBTdG9wIGFueSBleGlzdGluZyBhdXRvcGxheVxyXG4gICAgICAgICAgLy8gVXNlIHNldFRpbWVvdXQgdG8gYXZvaWQgY2hhbmdlIGRldGVjdGlvbiBpc3N1ZXNcclxuICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLnN0YXJ0QXV0b3BsYXkoKTtcclxuICAgICAgICAgIH0sIDApO1xyXG4gICAgICAgIH1cclxuICAgICAgICBcclxuICAgICAgICAvLyBUcmlnZ2VyIGNoYW5nZSBkZXRlY3Rpb24gYWZ0ZXIgc2V0dGluZyB2YWx1ZXNcclxuICAgICAgICB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XHJcbiAgICAgIH0sXHJcbiAgICAgIGVycm9yOiAoZXJyKSA9PiB7XHJcbiAgICAgICAgY29uc29sZS5lcnJvcignRXJyb3IgZmV0Y2hpbmcgYmFubmVyczonLCBlcnIpO1xyXG4gICAgICAgIHRoaXMuYmFubmVycy5zZXQoW10pO1xyXG4gICAgICAgIHRoaXMuYmFubmVybGVuZ3RoLnNldCgwKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBwcmVsb2FkQmFubmVySW1hZ2VzKGJhbm5lcnM6IEJhbm5lclRzW10pIHtcclxuICAgIC8vIFByZWxvYWQgYWxsIGltYWdlcyBmb3Igc21vb3RoIHRyYW5zaXRpb25zXHJcbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgYmFubmVycy5mb3JFYWNoKChiYW5uZXIsIGluZGV4KSA9PiB7XHJcbiAgICAgICAgY29uc3QgaW1hZ2VVcmwgPSB0aGlzLmdldEJhbm5lckltYWdlVXJsKGJhbm5lci5pbWFnZVVybCk7XHJcbiAgICAgICAgaWYgKGltYWdlVXJsKSB7XHJcbiAgICAgICAgICBjb25zdCBpbWcgPSBuZXcgSW1hZ2UoKTtcclxuICAgICAgICAgIGltZy5vbmxvYWQgPSAoKSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBCYW5uZXIgJHtpbmRleH0gaW1hZ2UgcHJlbG9hZGVkOmAsIGltYWdlVXJsKTtcclxuICAgICAgICAgIH07XHJcbiAgICAgICAgICBpbWcub25lcnJvciA9ICgpID0+IHtcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgQmFubmVyICR7aW5kZXh9IGltYWdlIGZhaWxlZCB0byBwcmVsb2FkOmAsIGltYWdlVXJsKTtcclxuICAgICAgICAgIH07XHJcbiAgICAgICAgICBpbWcuc3JjID0gaW1hZ2VVcmw7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0sIDEwMCk7XHJcbiAgfVxyXG5cclxuICBuZ0FmdGVyVmlld0luaXQoKSB7XHJcbiAgICAvLyBFbnN1cmUgaW5pdGlhbCBzdGF0ZSBpcyBzZXQgYWZ0ZXIgdmlldyBpbml0XHJcbiAgICB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XHJcbiAgfVxyXG5cclxuICBuZXh0U2xpZGUoKSB7XHJcbiAgICBjb25zdCBsZW5ndGggPSB0aGlzLmJhbm5lcnMoKS5sZW5ndGg7XHJcbiAgICBpZiAobGVuZ3RoID09PSAwKSByZXR1cm47XHJcbiAgICB0aGlzLmN1cnJlbnRTbGlkZS5zZXQoKHRoaXMuY3VycmVudFNsaWRlKCkgKyAxKSAlIGxlbmd0aCk7XHJcbiAgfVxyXG5cclxuICBwcmV2U2xpZGUoKSB7XHJcbiAgICBjb25zdCBsZW5ndGggPSB0aGlzLmJhbm5lcnMoKS5sZW5ndGg7XHJcbiAgICBpZiAobGVuZ3RoID09PSAwKSByZXR1cm47XHJcbiAgICB0aGlzLmN1cnJlbnRTbGlkZS5zZXQoKHRoaXMuY3VycmVudFNsaWRlKCkgLSAxICsgbGVuZ3RoKSAlIGxlbmd0aCk7XHJcbiAgfVxyXG5cclxuICBnb1RvU2xpZGUoaW5kZXg6IG51bWJlcikge1xyXG4gICAgY29uc3QgbGVuZ3RoID0gdGhpcy5iYW5uZXJzKCkubGVuZ3RoO1xyXG4gICAgaWYgKGxlbmd0aCA9PT0gMCB8fCBpbmRleCA8IDAgfHwgaW5kZXggPj0gbGVuZ3RoKSByZXR1cm47XHJcbiAgICB0aGlzLmN1cnJlbnRTbGlkZS5zZXQoaW5kZXgpO1xyXG4gIH1cclxuXHJcbiAgc3RhcnRBdXRvcGxheSgpIHtcclxuICAgIGlmICh0aGlzLmJhbm5lcnMoKS5sZW5ndGggPT09IDApIHJldHVybjtcclxuICAgIHRoaXMuc3RvcEF1dG9wbGF5KCk7IC8vIENsZWFyIGFueSBleGlzdGluZyBpbnRlcnZhbFxyXG4gICAgdGhpcy5hdXRvcGxheUludGVydmFsID0gc2V0SW50ZXJ2YWwoKCkgPT4ge1xyXG4gICAgICBpZiAodGhpcy5iYW5uZXJzKCkubGVuZ3RoID4gMCkge1xyXG4gICAgICAgIHRoaXMubmV4dFNsaWRlKCk7XHJcbiAgICAgIH1cclxuICAgIH0sIDMwMDApO1xyXG4gIH1cclxuXHJcbiAgc3RvcEF1dG9wbGF5KCkge1xyXG4gICAgY2xlYXJJbnRlcnZhbCh0aGlzLmF1dG9wbGF5SW50ZXJ2YWwpO1xyXG4gIH1cclxuXHJcbiAgZ2V0QmFubmVySW1hZ2VVcmwoaW1hZ2VVcmw6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHN0cmluZyB7XHJcbiAgICBpZiAoIWltYWdlVXJsKSByZXR1cm4gJyc7XHJcbiAgICAvLyBJZiBhbHJlYWR5IGEgZnVsbCBVUkwsIHJldHVybiBhcyBpc1xyXG4gICAgaWYgKGltYWdlVXJsLnN0YXJ0c1dpdGgoJ2h0dHA6Ly8nKSB8fCBpbWFnZVVybC5zdGFydHNXaXRoKCdodHRwczovLycpKSB7XHJcbiAgICAgIHJldHVybiBpbWFnZVVybDtcclxuICAgIH1cclxuICAgIC8vIElmIGl0J3MgYSByZWxhdGl2ZSBwYXRoIHN0YXJ0aW5nIHdpdGggLywgcmV0dXJuIGFzIGlzXHJcbiAgICBpZiAoaW1hZ2VVcmwuc3RhcnRzV2l0aCgnLycpKSB7XHJcbiAgICAgIHJldHVybiBgaHR0cDovL2xvY2FsaG9zdDo1MDYyJHtpbWFnZVVybH1gO1xyXG4gICAgfVxyXG4gICAgLy8gSWYgaXQncyBqdXN0IGEgZmlsZW5hbWUgb3IgcmVsYXRpdmUgcGF0aCwgY29uc3RydWN0IHRoZSBmdWxsIFVSTFxyXG4gICAgaWYgKGltYWdlVXJsLnN0YXJ0c1dpdGgoJ2ltYWdlcy8nKSkge1xyXG4gICAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi8ke2ltYWdlVXJsfWA7XHJcbiAgICB9XHJcbiAgICAvLyBJZiBpdCdzIGp1c3QgYSBmaWxlbmFtZSwgYWRkIHRoZSBwYXRoXHJcbiAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi9pbWFnZXMvYmFubmVycy8ke2ltYWdlVXJsfWA7XHJcbiAgfVxyXG5cclxuICBoYW5kbGVJbWFnZUVycm9yKGV2ZW50OiBFdmVudCwgaW1hZ2VVcmw6IHN0cmluZyB8IHVuZGVmaW5lZCkge1xyXG4gICAgY29uc3QgaW1nID0gZXZlbnQudGFyZ2V0IGFzIEhUTUxJbWFnZUVsZW1lbnQ7XHJcbiAgICBpbWcuc3JjID0gJ2Fzc2V0cy9pbWFnZXMvcGxhY2Vob2xkZXIuanBnJztcclxuICAgIGlmIChpbWFnZVVybCkge1xyXG4gICAgICBjb25zb2xlLmVycm9yKCdCYW5uZXIgaW1hZ2UgZmFpbGVkIHRvIGxvYWQ6JywgaW1hZ2VVcmwpO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG4iLCJAaWYgKGJhbm5lcnMoKS5sZW5ndGggPiAwKSB7XHJcbjxkaXYgY2xhc3M9XCJyZWxhdGl2ZSBtYWluLWJhbm5lci1zbGlkZXJcIiAobW91c2VlbnRlcik9XCJzdG9wQXV0b3BsYXkoKVwiIChtb3VzZWxlYXZlKT1cInN0YXJ0QXV0b3BsYXkoKVwiPlxyXG4gIDxkaXYgY2xhc3M9XCJmbGV4IHRyYW5zaXRpb24tdHJhbnNmb3JtIGR1cmF0aW9uLTUwMCBlYXNlLWluLW91dCBtYWluLWJhbm5lci1jb250YWluZXJcIlxyXG4gICAgW3N0eWxlLnRyYW5zZm9ybV09XCIndHJhbnNsYXRlWCgtJyArIChjdXJyZW50U2xpZGUoKSAqIDEwMCkgKyAnJSknXCI+XHJcbiAgICBAZm9yIChiYW5uZXIgb2YgYmFubmVycygpOyB0cmFjayAkaW5kZXgpIHtcclxuICAgIDxkaXYgY2xhc3M9XCJyZWxhdGl2ZSB3LWZ1bGwgZmxleC1ub25lIG1haW4tYmFubmVyLXNsaWRlXCI+XHJcbiAgICAgIDxhIFxyXG4gICAgICAgIFtocmVmXT1cImJhbm5lci5saW5rIHx8ICcjJ1wiIFxyXG4gICAgICAgIFt0YXJnZXRdPVwiYmFubmVyLmxpbms/LnN0YXJ0c1dpdGgoJ2h0dHAnKSA/ICdfYmxhbmsnIDogJ19zZWxmJ1wiXHJcbiAgICAgICAgY2xhc3M9XCJiYW5uZXItbGluayBibG9jayB3LWZ1bGwgb3ZlcmZsb3ctaGlkZGVuIGdyb3VwXCI+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImJhbm5lci1pbWFnZS13cmFwcGVyIHJlbGF0aXZlIG92ZXJmbG93LWhpZGRlbiB3LWZ1bGxcIj5cclxuICAgICAgICAgIDxpbWcgXHJcbiAgICAgICAgICAgIFtzcmNdPVwiZ2V0QmFubmVySW1hZ2VVcmwoYmFubmVyLmltYWdlVXJsKVwiIFxyXG4gICAgICAgICAgICBbYWx0XT1cImJhbm5lci50aXRsZSB8fCAnQmFubmVyJ1wiXHJcbiAgICAgICAgICAgIGNsYXNzPVwiYmFubmVyLWltYWdlIHctZnVsbCBoLWF1dG8gb2JqZWN0LWNvbnRhaW4gYmxvY2sgYmctcm9jay1ibHVlIHRyYW5zaXRpb24tdHJhbnNmb3JtIGR1cmF0aW9uLTUwMFwiXHJcbiAgICAgICAgICAgIGxvYWRpbmc9XCJlYWdlclwiXHJcbiAgICAgICAgICAgIFthdHRyLmZldGNocHJpb3JpdHldPVwiJGluZGV4ID09PSAwID8gJ2hpZ2gnIDogJ2F1dG8nXCJcclxuICAgICAgICAgICAgKGVycm9yKT1cImhhbmRsZUltYWdlRXJyb3IoJGV2ZW50LCBiYW5uZXIuaW1hZ2VVcmwpXCIgLz5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJiYW5uZXItb3ZlcmxheSBhYnNvbHV0ZSBpbnNldC0wIGJnLWJsYWNrLzAgZ3JvdXAtaG92ZXI6YmctYmxhY2svMTAgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tNTAwXCI+PC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIDwvYT5cclxuICAgIDwvZGl2PlxyXG4gICAgfVxyXG4gIDwvZGl2PlxyXG5cclxuICA8IS0tIC8vLy8vLy8vLy8vLy8vIG5leHQvcHJldiBidXR0b25zIC8vLy8vLy8vLy8vLyAtLT5cclxuICA8YnV0dG9uXHJcbiAgICBjbGFzcz1cImhpZGRlbiBtZDpibG9jayB3LTEwIGgtMTAgbGVhZGluZy01IHotMiBjdXJzb3ItcG9pbnRlciBhYnNvbHV0ZSB0ZXh0LXdoaXRlIHAtMyBib3JkZXItbm9uZSB0ZXh0LWxnIHRvcC0xLzIgdHJhbnNmb3JtIC10cmFuc2xhdGUteS0xLzIgYmctYmxhY2svNTAgcm91bmRlZC1mdWxsIGxlZnQtMi41IGNvbnRhaW5lciBteC1hdXRvIHB4LTNcIlxyXG4gICAgKGNsaWNrKT1cInByZXZTbGlkZSgpXCI+JiMxMDA5NDs8L2J1dHRvbj5cclxuICA8YnV0dG9uXHJcbiAgICBjbGFzcz1cImhpZGRlbiBtZDpibG9jayBuZXh0IHctMTAgaC0xMCBsZWFkaW5nLTUgei0yIGN1cnNvci1wb2ludGVyIGFic29sdXRlIHRleHQtd2hpdGUgcC0zIGJvcmRlci1ub25lIHRleHQtbGcgdG9wLTEvMiB0cmFuc2Zvcm0gLXRyYW5zbGF0ZS15LTEvMiBiZy1ibGFjay81MCByb3VuZGVkLWZ1bGwgcmlnaHQtMi41IGNvbnRhaW5lciBteC1hdXRvIHB4LTNcIlxyXG4gICAgKGNsaWNrKT1cIm5leHRTbGlkZSgpXCI+JiMxMDA5NTs8L2J1dHRvbj5cclxuXHJcbiAgPCEtLSAvLy8vLy8vLy8vIHBhZ2luYXRpb24gLy8vLy8vLy8vLy8vLyAtLT5cclxuICA8ZGl2IGNsYXNzPVwiei0yIHctZnVsbCBhYnNvbHV0ZSBib3R0b20tNCB0ZXh0LWNlbnRlclwiPlxyXG4gICAgQGZvciAoYmFubmVyIG9mIGJhbm5lcnMoKTsgdHJhY2sgJGluZGV4KSB7XHJcbiAgICA8c3BhbiAoY2xpY2spPVwiZ29Ub1NsaWRlKCRpbmRleClcIiBjbGFzcz1cImlubGluZS1ibG9jayB3LTMgaC0zIG14LTEgY3Vyc29yLXBvaW50ZXIgcm91bmRlZC1mdWxsIFwiIFtuZ0NsYXNzXT1cIntcclxuICAgICAgICAnYmctd2hpdGUvNTAnOiAkaW5kZXggIT0gY3VycmVudFNsaWRlKCkgLCdiZy13aGl0ZSc6ICRpbmRleCA9PT0gY3VycmVudFNsaWRlKCl9XCI+PC9zcGFuPlxyXG4gICAgfVxyXG4gIDwvZGl2PlxyXG48L2Rpdj5cclxufVxyXG4iLCJpbXBvcnQgeyBDb21wb25lbnQsIGluamVjdCwgT25Jbml0LCBzaWduYWwgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgUm91dGVyIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuaW1wb3J0IHsgSG9tZVNlcnYgfSBmcm9tICcuLi8uLi8uLi8uLi9zZXJ2aWNlcy9ob21lLXNlcnYnO1xyXG5pbXBvcnQgeyBDYXRlZ29yeSB9IGZyb20gJy4uLy4uLy4uLy4uL3R5cGVzL0hvbWV0cyc7XHJcblxyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ2FwcC1jYXRlZ29yaWVzLXNlY3Rpb24nLFxyXG4gIGltcG9ydHM6IFtdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9jYXRlZ29yaWVzLXNlY3Rpb24uaHRtbCcsXHJcbiAgc3R5bGVVcmw6ICcuL2NhdGVnb3JpZXMtc2VjdGlvbi5jc3MnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgQ2F0ZWdvcmllc1NlY3Rpb24gaW1wbGVtZW50cyBPbkluaXQge1xyXG4gIG5nT25Jbml0KCk6IHZvaWQge1xyXG4gICAgdGhpcy5nZXRDYXRlZ29yaWVzKCk7XHJcbiAgfVxyXG4gIGhvbWVTZXJ2ID0gaW5qZWN0KEhvbWVTZXJ2KTtcclxuICByb3V0ZXIgPSBpbmplY3QoUm91dGVyKTtcclxuICBjYXRlZ29yaWVzID0gc2lnbmFsPENhdGVnb3J5W10+KFtdKTtcclxuICBpc0xvYWRpbmcgPSBzaWduYWw8Ym9vbGVhbj4odHJ1ZSk7XHJcbiAgXHJcbiAgZ2V0Q2F0ZWdvcmllcygpIHtcclxuICAgIHRoaXMuaXNMb2FkaW5nLnNldCh0cnVlKTtcclxuICAgIHRoaXMuaG9tZVNlcnYuZ2V0SG9tZURhdGEoKS5zdWJzY3JpYmUoe1xyXG4gICAgICBuZXh0OiAocmVzKSA9PiB7XHJcbiAgICAgICAgLy8gRmlsdGVyIG91dCBjYXRlZ29yaWVzIHdpdGhvdXQgaW1hZ2VVcmxcclxuICAgICAgICBjb25zdCBjYXRlZ29yaWVzV2l0aEltYWdlcyA9IChyZXMuY2F0ZWdvcmllcyB8fCBbXSkuZmlsdGVyKFxyXG4gICAgICAgICAgKGNhdGVnb3J5KSA9PiBjYXRlZ29yeS5pbWFnZVVybCAmJiBjYXRlZ29yeS5pbWFnZVVybC50cmltKCkgIT09ICcnXHJcbiAgICAgICAgKTtcclxuICAgICAgICB0aGlzLmNhdGVnb3JpZXMuc2V0KGNhdGVnb3JpZXNXaXRoSW1hZ2VzKTtcclxuICAgICAgICB0aGlzLmlzTG9hZGluZy5zZXQoZmFsc2UpO1xyXG4gICAgICAgIGNvbnNvbGUubG9nKCdDYXRlZ29yaWVzIHdpdGggaW1hZ2VzOicsIHRoaXMuY2F0ZWdvcmllcygpKTtcclxuICAgICAgfSxcclxuICAgICAgZXJyb3I6IChlcnIpID0+IHtcclxuICAgICAgICBjb25zb2xlLmVycm9yKCdFcnJvciBsb2FkaW5nIGNhdGVnb3JpZXM6JywgZXJyKTtcclxuICAgICAgICB0aGlzLmlzTG9hZGluZy5zZXQoZmFsc2UpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIG5hdmlnYXRlVG9DYXRlZ29yeShjYXRlZ29yeUlkOiBudW1iZXIpOiB2b2lkIHtcclxuICAgIGlmIChjYXRlZ29yeUlkKSB7XHJcbiAgICAgIHRoaXMucm91dGVyLm5hdmlnYXRlKFsnL2NhdGVnb3J5JywgY2F0ZWdvcnlJZF0pO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG4iLCI8ZGl2IGNsYXNzPVwiIGNvbnRhaW5lciBweC0zIG14LWF1dG8gcHktMTAgbWItMyBcIj5cclxuICA8ZGl2IGNsYXNzPVwiIGZsZXggaXRlbXMtY2VudGVyIG1iLTEwIHRleHQtMnhsIGdhcC0yICBqdXN0aWZ5LWNlbnRlciBcIj5cclxuICAgIDxpIGNsYXNzPVwiZmEtc29saWQgZmEtc2VlZGxpbmcgdGV4dC1bdmFyKC0tYWNjZW50KV0gZm9udC1ib2xkIHRleHQtM3hsIG1kOnRleHQtNHhsIGFuaW1hdGUtcHVsc2VcIiBzdHlsZT1cImFuaW1hdGlvbjogcHVsc2UgMnMgY3ViaWMtYmV6aWVyKDAuNCwgMCwgMC42LCAxKSBpbmZpbml0ZTtcIj48L2k+XHJcbiAgICA8aDIgY2xhc3M9XCJ0ZXh0LTN4bCBtZDp0ZXh0LTR4bCBmb250LWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV1cIj5PdXIgQ2F0ZWdvcmllczwvaDI+XHJcbiAgPC9kaXY+XHJcbiAgPGRpdiBjbGFzcz1cIiBncmlkIGdyaWQtY29scy0yIHNtOmdyaWQtY29scy0zIG1kOmdyaWQtY29scy00IGxnOmdyaWQtY29scy01IGp1c3RpZnktYmV0d2VlbiBpdGVtcy1jZW50ZXIgZ2FwLTQgbWQ6Z2FwLTZcIj5cclxuXHJcbiAgICBAZm9yIChjYXRlZ29yeSBvZiBjYXRlZ29yaWVzKCk7IHRyYWNrICRpbmRleCkge1xyXG4gICAgICBAaWYgKGNhdGVnb3J5LmltYWdlVXJsICYmIGNhdGVnb3J5LmltYWdlVXJsLnRyaW0oKSAhPT0gJycpIHtcclxuICAgICAgICA8ZGl2XHJcbiAgICAgICAgICAoY2xpY2spPVwibmF2aWdhdGVUb0NhdGVnb3J5KGNhdGVnb3J5LmlkKVwiXHJcbiAgICAgICAgICBjbGFzcz1cInRleHQtY2VudGVyIGdyb3VwIGN1cnNvci1wb2ludGVyIGNhdGVnb3J5LWl0ZW0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwXCJcclxuICAgICAgICA+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2F0ZWdvcnktaW1hZ2Utd3JhcHBlciBiZy1ncmFkaWVudC10by1iciBmcm9tLVt2YXIoLS1zZWNvbmRhcnkpXSB0by1bdmFyKC0tYmFja2dyb3VuZCldIHctMzIgaC0zMiBtZDp3LTQwIG1kOmgtNDAgcm91bmRlZC1mdWxsIG92ZXJmbG93LWhpZGRlbiBteC1hdXRvIHNoYWRvdy1sZyBncm91cC1ob3ZlcjpzaGFkb3ctMnhsIGJvcmRlci00IGJvcmRlci1bdmFyKC0tYmctY2FyZCldIGdyb3VwLWhvdmVyOmJvcmRlci1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpOyBib3gtc2hhZG93OiAwIDhweCAyMHB4IHZhcigtLXNoYWRvdy1tZCk7XCI+XHJcbiAgICAgICAgICAgIDxpbWcgW3NyY109XCJjYXRlZ29yeS5pbWFnZVVybFwiIFthbHRdPVwiY2F0ZWdvcnkubmFtZVwiIGNsYXNzPVwiY2F0ZWdvcnktaW1hZ2Ugdy1mdWxsIGgtZnVsbCBtYXgtdy1mdWxsIG1heC1oLWZ1bGwgb2JqZWN0LWNvdmVyIHRyYW5zaXRpb24tdHJhbnNmb3JtIGR1cmF0aW9uLTUwMFwiIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc21vb3RoKTtcIj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPGgyIGNsYXNzPVwibXQtMyB0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXSBmb250LXNlbWlib2xkIGdyb3VwLWhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tY29sb3JzIGR1cmF0aW9uLTMwMFwiIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc21vb3RoKTtcIj57e2NhdGVnb3J5Lm5hbWV9fTwvaDI+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIEBpZiAoaXNMb2FkaW5nKCkgfHwgY2F0ZWdvcmllcygpLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICA8ZGl2IGNsYXNzPVwiY29sLXNwYW4tZnVsbCBmbGV4IGp1c3RpZnktY2VudGVyIGl0ZW1zLWNlbnRlciBweS0yMFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJhbmltYXRlLXNwaW4gcm91bmRlZC1mdWxsIGgtMTIgdy0xMiBib3JkZXItdC0yIGJvcmRlci1iLTIgYm9yZGVyLVt2YXIoLS1hY2NlbnQpXVwiPjwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgIH1cclxuICA8L2Rpdj5cclxuPC9kaXY+XHJcbiIsImltcG9ydCB7IENvbXBvbmVudCwgaW5qZWN0LCBPbkluaXQsIHNpZ25hbCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xyXG5pbXBvcnQgeyBSb3V0ZXJMaW5rIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuaW1wb3J0IHsgSG9tZVNlcnYsIFRvcFJhbmtlZENhdGVnb3J5LCBUb3BSYW5rZWRQcm9kdWN0LCBCYW5uZXIgfSBmcm9tICcuLi8uLi8uLi8uLi9zZXJ2aWNlcy9ob21lLXNlcnYnO1xyXG5pbXBvcnQgeyBQcm9kdWN0Q2FyZCB9IGZyb20gJy4uLy4uLy4uLy4uL3NoYXJlZC9wcm9kdWN0LWNhcmQvcHJvZHVjdC1jYXJkJztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnYXBwLWNhdGVnb3JpZXMtcHJvZHVjdHMtc2VjdGlvbicsXHJcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcclxuICBpbXBvcnRzOiBbQ29tbW9uTW9kdWxlLCBSb3V0ZXJMaW5rLCBQcm9kdWN0Q2FyZF0sXHJcbiAgdGVtcGxhdGVVcmw6ICcuL2NhdGVnb3JpZXMtcHJvZHVjdHMtc2VjdGlvbi5odG1sJyxcclxuICBzdHlsZVVybDogJy4vY2F0ZWdvcmllcy1wcm9kdWN0cy1zZWN0aW9uLmNzcydcclxufSlcclxuZXhwb3J0IGNsYXNzIENhdGVnb3JpZXNQcm9kdWN0c1NlY3Rpb24gaW1wbGVtZW50cyBPbkluaXQge1xyXG4gIHByaXZhdGUgaG9tZVNlcnYgPSBpbmplY3QoSG9tZVNlcnYpO1xyXG4gIFxyXG4gIGNhdGVnb3JpZXMgPSBzaWduYWw8VG9wUmFua2VkQ2F0ZWdvcnlbXT4oW10pO1xyXG4gIGJhbm5lcnMgPSBzaWduYWw8QmFubmVyW10+KFtdKTtcclxuICBpc0xvYWRpbmcgPSBzaWduYWw8Ym9vbGVhbj4odHJ1ZSk7XHJcbiAgZXJyb3IgPSBzaWduYWw8c3RyaW5nIHwgbnVsbD4obnVsbCk7XHJcblxyXG4gIC8vIFRyYWNrIHNjcm9sbCBwb3NpdGlvbnMgZm9yIGVhY2ggY2Fyb3VzZWxcclxuICBzY3JvbGxQb3NpdGlvbnMgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpO1xyXG5cclxuICBuZ09uSW5pdCgpOiB2b2lkIHtcclxuICAgIHRoaXMubG9hZERhdGEoKTtcclxuICB9XHJcblxyXG4gIGxvYWREYXRhKCk6IHZvaWQge1xyXG4gICAgdGhpcy5pc0xvYWRpbmcuc2V0KHRydWUpO1xyXG4gICAgXHJcbiAgICAvLyBGZXRjaCBib3RoIGNhdGVnb3JpZXMgYW5kIGJhbm5lcnMgaW4gcGFyYWxsZWxcclxuICAgIHRoaXMuaG9tZVNlcnYuZ2V0VG9wUmFua2VkQ2F0ZWdvcmllcygpLnN1YnNjcmliZSh7XHJcbiAgICAgIG5leHQ6IChjYXRlZ29yaWVzKSA9PiB7XHJcbiAgICAgICAgdGhpcy5jYXRlZ29yaWVzLnNldChjYXRlZ29yaWVzKTtcclxuICAgICAgICB0aGlzLmlzTG9hZGluZy5zZXQoZmFsc2UpO1xyXG4gICAgICAgIC8vIEluaXRpYWxpemUgY2Fyb3VzZWwgcG9zaXRpb25zIGFmdGVyIGRhdGEgbG9hZHNcclxuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgICAgIGNhdGVnb3JpZXMuZm9yRWFjaChjYXRlZ29yeSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnN0IGNhcm91c2VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGNhcm91c2VsLSR7Y2F0ZWdvcnkuY2F0ZWdvcnlfaWR9YCk7XHJcbiAgICAgICAgICAgIGlmIChjYXJvdXNlbCkge1xyXG4gICAgICAgICAgICAgIGNhcm91c2VsLnN0eWxlLnRyYW5zZm9ybSA9ICd0cmFuc2xhdGVYKDBweCknO1xyXG4gICAgICAgICAgICAgIHRoaXMuc2Nyb2xsUG9zaXRpb25zLnNldChjYXRlZ29yeS5jYXRlZ29yeV9pZCwgMCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0sIDEwMCk7XHJcbiAgICAgIH0sXHJcbiAgICAgIGVycm9yOiAoZXJyKSA9PiB7XHJcbiAgICAgICAgY29uc29sZS5lcnJvcignRXJyb3IgbG9hZGluZyBjYXRlZ29yaWVzOicsIGVycik7XHJcbiAgICAgICAgdGhpcy5lcnJvci5zZXQoJ0ZhaWxlZCB0byBsb2FkIGNhdGVnb3JpZXMnKTtcclxuICAgICAgICB0aGlzLmlzTG9hZGluZy5zZXQoZmFsc2UpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICB0aGlzLmhvbWVTZXJ2LmdldE1pZGRsZUJhbm5lcnMoKS5zdWJzY3JpYmUoe1xyXG4gICAgICBuZXh0OiAoYmFubmVycykgPT4ge1xyXG4gICAgICAgIHRoaXMuYmFubmVycy5zZXQoYmFubmVycyk7XHJcbiAgICAgIH0sXHJcbiAgICAgIGVycm9yOiAoZXJyKSA9PiB7XHJcbiAgICAgICAgY29uc29sZS5lcnJvcignRXJyb3IgbG9hZGluZyBiYW5uZXJzOicsIGVycik7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgLy8gR2V0IGEgc2luZ2xlIGJhbm5lciBmb3IgYSBzcGVjaWZpYyBjYXRlZ29yeSBpbmRleCAoY3ljbGluZyB0aHJvdWdoIGF2YWlsYWJsZSBiYW5uZXJzKVxyXG4gIGdldEJhbm5lckZvckluZGV4KGluZGV4OiBudW1iZXIpOiBCYW5uZXIgfCBudWxsIHtcclxuICAgIGNvbnN0IGJhbm5lcnMgPSB0aGlzLmJhbm5lcnMoKTtcclxuICAgIGlmIChiYW5uZXJzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XHJcbiAgICAvLyBDeWNsZSB0aHJvdWdoIGJhbm5lcnMgYmFzZWQgb24gY2F0ZWdvcnkgaW5kZXhcclxuICAgIHJldHVybiBiYW5uZXJzW2luZGV4ICUgYmFubmVycy5sZW5ndGhdO1xyXG4gIH1cclxuXHJcbiAgLy8gU2Nyb2xsIGNhcm91c2VsIGxlZnQgLSB1c2UgbmF0aXZlIHNjcm9sbCBvbiBtb2JpbGUsIHRyYW5zZm9ybSBvbiBkZXNrdG9wXHJcbiAgc2Nyb2xsTGVmdChjYXRlZ29yeUlkOiBudW1iZXIsIGNhcm91c2VsSWQ6IHN0cmluZyk6IHZvaWQge1xyXG4gICAgY29uc3QgY2Fyb3VzZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChjYXJvdXNlbElkKTtcclxuICAgIGlmICghY2Fyb3VzZWwpIHJldHVybjtcclxuICAgIFxyXG4gICAgY29uc3QgaXNNb2JpbGUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDc2ODtcclxuICAgIGNvbnN0IHNjcm9sbEFtb3VudCA9IDMwMDtcclxuICAgIFxyXG4gICAgaWYgKGlzTW9iaWxlKSB7XHJcbiAgICAgIC8vIFVzZSBuYXRpdmUgc2Nyb2xsIG9uIG1vYmlsZVxyXG4gICAgICBjYXJvdXNlbC5zY3JvbGxCeSh7IGxlZnQ6IC1zY3JvbGxBbW91bnQsIGJlaGF2aW9yOiAnc21vb3RoJyB9KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIC8vIFVzZSB0cmFuc2Zvcm0gb24gZGVza3RvcFxyXG4gICAgICBjb25zdCBjdXJyZW50UG9zID0gdGhpcy5zY3JvbGxQb3NpdGlvbnMuZ2V0KGNhdGVnb3J5SWQpIHx8IDA7XHJcbiAgICAgIGNvbnN0IG5ld1BvcyA9IE1hdGgubWF4KDAsIGN1cnJlbnRQb3MgLSBzY3JvbGxBbW91bnQpO1xyXG4gICAgICBjYXJvdXNlbC5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlWCgtJHtuZXdQb3N9cHgpYDtcclxuICAgICAgY2Fyb3VzZWwuc3R5bGUudHJhbnNpdGlvbiA9ICd0cmFuc2Zvcm0gMC4zcyBlYXNlJztcclxuICAgICAgdGhpcy5zY3JvbGxQb3NpdGlvbnMuc2V0KGNhdGVnb3J5SWQsIG5ld1Bvcyk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBTY3JvbGwgY2Fyb3VzZWwgcmlnaHQgLSB1c2UgbmF0aXZlIHNjcm9sbCBvbiBtb2JpbGUsIHRyYW5zZm9ybSBvbiBkZXNrdG9wXHJcbiAgc2Nyb2xsUmlnaHQoY2F0ZWdvcnlJZDogbnVtYmVyLCBjYXJvdXNlbElkOiBzdHJpbmcpOiB2b2lkIHtcclxuICAgIGNvbnN0IGNhcm91c2VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoY2Fyb3VzZWxJZCk7XHJcbiAgICBpZiAoIWNhcm91c2VsKSByZXR1cm47XHJcbiAgICBcclxuICAgIGNvbnN0IGlzTW9iaWxlID0gd2luZG93LmlubmVyV2lkdGggPCA3Njg7XHJcbiAgICBjb25zdCBzY3JvbGxBbW91bnQgPSAzMDA7XHJcbiAgICBcclxuICAgIGlmIChpc01vYmlsZSkge1xyXG4gICAgICAvLyBVc2UgbmF0aXZlIHNjcm9sbCBvbiBtb2JpbGVcclxuICAgICAgY2Fyb3VzZWwuc2Nyb2xsQnkoeyBsZWZ0OiBzY3JvbGxBbW91bnQsIGJlaGF2aW9yOiAnc21vb3RoJyB9KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIC8vIFVzZSB0cmFuc2Zvcm0gb24gZGVza3RvcFxyXG4gICAgICBjb25zdCBjdXJyZW50UG9zID0gdGhpcy5zY3JvbGxQb3NpdGlvbnMuZ2V0KGNhdGVnb3J5SWQpIHx8IDA7XHJcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IGNhcm91c2VsLnBhcmVudEVsZW1lbnQ7XHJcbiAgICAgIGlmIChjb250YWluZXIpIHtcclxuICAgICAgICBjb25zdCBtYXhTY3JvbGwgPSBNYXRoLm1heCgwLCBjYXJvdXNlbC5zY3JvbGxXaWR0aCAtIGNvbnRhaW5lci5jbGllbnRXaWR0aCk7XHJcbiAgICAgICAgY29uc3QgbmV3UG9zID0gTWF0aC5taW4obWF4U2Nyb2xsLCBjdXJyZW50UG9zICsgc2Nyb2xsQW1vdW50KTtcclxuICAgICAgICBjYXJvdXNlbC5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlWCgtJHtuZXdQb3N9cHgpYDtcclxuICAgICAgICBjYXJvdXNlbC5zdHlsZS50cmFuc2l0aW9uID0gJ3RyYW5zZm9ybSAwLjNzIGVhc2UnO1xyXG4gICAgICAgIHRoaXMuc2Nyb2xsUG9zaXRpb25zLnNldChjYXRlZ29yeUlkLCBuZXdQb3MpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBQcmV2ZW50IHdoZWVsIHNjcm9sbGluZyBvbiBjYXJvdXNlbHNcclxuICBwcmV2ZW50V2hlZWxTY3JvbGwoZXZlbnQ6IFdoZWVsRXZlbnQsIGNhcm91c2VsSWQ6IHN0cmluZyk6IHZvaWQge1xyXG4gICAgY29uc3QgY2Fyb3VzZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChjYXJvdXNlbElkKTtcclxuICAgIGlmIChjYXJvdXNlbCAmJiBldmVudC5kZWx0YVggIT09IDApIHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBHZXQgYmFubmVyIGltYWdlIFVSTCB3aXRoIHByb3BlciBiYWNrZW5kIFVSTFxyXG4gIGdldEJhbm5lckltYWdlVXJsKGltYWdlVXJsOiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgaWYgKCFpbWFnZVVybCkgcmV0dXJuICcnO1xyXG4gICAgLy8gSWYgYWxyZWFkeSBhIGZ1bGwgVVJMLCByZXR1cm4gYXMgaXNcclxuICAgIGlmIChpbWFnZVVybC5zdGFydHNXaXRoKCdodHRwOi8vJykgfHwgaW1hZ2VVcmwuc3RhcnRzV2l0aCgnaHR0cHM6Ly8nKSkge1xyXG4gICAgICByZXR1cm4gaW1hZ2VVcmw7XHJcbiAgICB9XHJcbiAgICAvLyBJZiBpdCdzIGEgcmVsYXRpdmUgcGF0aCBzdGFydGluZyB3aXRoIC8sIHJldHVybiBhcyBpc1xyXG4gICAgaWYgKGltYWdlVXJsLnN0YXJ0c1dpdGgoJy8nKSkge1xyXG4gICAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2MiR7aW1hZ2VVcmx9YDtcclxuICAgIH1cclxuICAgIC8vIElmIGl0J3MganVzdCBhIGZpbGVuYW1lIG9yIHJlbGF0aXZlIHBhdGgsIGNvbnN0cnVjdCB0aGUgZnVsbCBVUkxcclxuICAgIGlmIChpbWFnZVVybC5zdGFydHNXaXRoKCdpbWFnZXMvJykpIHtcclxuICAgICAgcmV0dXJuIGBodHRwOi8vbG9jYWxob3N0OjUwNjIvJHtpbWFnZVVybH1gO1xyXG4gICAgfVxyXG4gICAgLy8gRGVmYXVsdDogYXNzdW1lIGl0J3MgaW4gaW1hZ2VzL2Jhbm5lcnMgZm9sZGVyXHJcbiAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi9pbWFnZXMvYmFubmVycy8ke2ltYWdlVXJsfWA7XHJcbiAgfVxyXG5cclxuICAvLyBHZXQgcHJvZHVjdCBpbWFnZSBVUkwgd2l0aCBwcm9wZXIgYmFja2VuZCBVUkxcclxuICBnZXRQcm9kdWN0SW1hZ2VVcmwoaW1hZ2VVcmw6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICBpZiAoIWltYWdlVXJsKSByZXR1cm4gJyc7XHJcbiAgICAvLyBJZiBhbHJlYWR5IGEgZnVsbCBVUkwsIHJldHVybiBhcyBpc1xyXG4gICAgaWYgKGltYWdlVXJsLnN0YXJ0c1dpdGgoJ2h0dHA6Ly8nKSB8fCBpbWFnZVVybC5zdGFydHNXaXRoKCdodHRwczovLycpKSB7XHJcbiAgICAgIHJldHVybiBpbWFnZVVybDtcclxuICAgIH1cclxuICAgIC8vIElmIGl0J3MgYSByZWxhdGl2ZSBwYXRoIHN0YXJ0aW5nIHdpdGggLywgcmV0dXJuIGFzIGlzXHJcbiAgICBpZiAoaW1hZ2VVcmwuc3RhcnRzV2l0aCgnLycpKSB7XHJcbiAgICAgIHJldHVybiBgaHR0cDovL2xvY2FsaG9zdDo1MDYyJHtpbWFnZVVybH1gO1xyXG4gICAgfVxyXG4gICAgLy8gSWYgaXQncyBqdXN0IGEgZmlsZW5hbWUgb3IgcmVsYXRpdmUgcGF0aCwgY29uc3RydWN0IHRoZSBmdWxsIFVSTFxyXG4gICAgaWYgKGltYWdlVXJsLnN0YXJ0c1dpdGgoJ2ltYWdlcy8nKSkge1xyXG4gICAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi8ke2ltYWdlVXJsfWA7XHJcbiAgICB9XHJcbiAgICAvLyBEZWZhdWx0OiBhc3N1bWUgaXQncyBpbiBpbWFnZXMvcHJvZHVjdHMgZm9sZGVyXHJcbiAgICByZXR1cm4gYGh0dHA6Ly9sb2NhbGhvc3Q6NTA2Mi9pbWFnZXMvcHJvZHVjdHMvJHtpbWFnZVVybH1gO1xyXG4gIH1cclxuXHJcbiAgLy8gQ29udmVydCBwcm9kdWN0IHRvIGZvcm1hdCBleHBlY3RlZCBieSBQcm9kdWN0Q2FyZFxyXG4gIGNvbnZlcnRQcm9kdWN0KHByb2R1Y3Q6IFRvcFJhbmtlZFByb2R1Y3QpOiBhbnkge1xyXG4gICAgLy8gR2V0IGltYWdlIFVSTCBmcm9tIHByb2R1Y3QgaW1hZ2VzIGFycmF5IC0gdXNlIGFjdHVhbCBpbWFnZSBmcm9tIHJlc3BvbnNlXHJcbiAgICBsZXQgaW1hZ2VVcmwgPSBwcm9kdWN0LmltYWdlcz8uWzBdPy5pbWFnZV91cmwgfHwgJyc7XHJcbiAgICBcclxuICAgIC8vIFByb2Nlc3MgdGhlIGltYWdlIFVSTCB0byBnZXQgZnVsbCBwYXRoXHJcbiAgICBpZiAoaW1hZ2VVcmwpIHtcclxuICAgICAgaW1hZ2VVcmwgPSB0aGlzLmdldFByb2R1Y3RJbWFnZVVybChpbWFnZVVybCk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gQ3JlYXRlIHN0b2NrIGFycmF5IGZvcm1hdCBleHBlY3RlZCBieSBQcm9kdWN0Q2FyZFxyXG4gICAgY29uc3Qgc3RvY2sgPSBwcm9kdWN0LmF2YWlsYWJsZV9zdG9jayA+IDAgPyBbe1xyXG4gICAgICBwcm9kdWN0SWQ6IHByb2R1Y3Quc2t1X2lkLFxyXG4gICAgICBwcm9kdWN0TmFtZTogcHJvZHVjdC5wcm9kdWN0X25hbWVfZW4sXHJcbiAgICAgIGJyYW5jaElkOiAwLCAvLyBEZWZhdWx0IGJyYW5jaFxyXG4gICAgICBicmFuY2hOYW1lOiAnTWFpbiBCcmFuY2gnLFxyXG4gICAgICBxdWFudGl0eTogcHJvZHVjdC5hdmFpbGFibGVfc3RvY2ssXHJcbiAgICAgIG1pbmltdW1TdG9ja0xldmVsOiAxMCxcclxuICAgICAgbWF4aW11bVN0b2NrTGV2ZWw6IDEwMCxcclxuICAgICAgbGFzdFJlc3RvY2tlZDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxyXG4gICAgICBpc0xvd1N0b2NrOiBwcm9kdWN0LmF2YWlsYWJsZV9zdG9jayA8IDEwLFxyXG4gICAgICBpc091dE9mU3RvY2s6IHByb2R1Y3QuYXZhaWxhYmxlX3N0b2NrID09PSAwXHJcbiAgICB9XSA6IFtdO1xyXG5cclxuICAgIHJldHVybiB7XHJcbiAgICAgIGlkOiBwcm9kdWN0LnNrdV9pZCxcclxuICAgICAgbmFtZTogcHJvZHVjdC5wcm9kdWN0X25hbWVfZW4sXHJcbiAgICAgIGRlc2NyaXB0aW9uOiBwcm9kdWN0LmRlc2NyaXB0aW9uIHx8ICcnLFxyXG4gICAgICBwcmljZTogcHJvZHVjdC5wcmljZV9iZWZvcmUgfHwgcHJvZHVjdC5wcmljZV9hZnRlcixcclxuICAgICAgZGlzY291bnRQcmljZTogcHJvZHVjdC5wcmljZV9iZWZvcmUgJiYgcHJvZHVjdC5wcmljZV9iZWZvcmUgPiBwcm9kdWN0LnByaWNlX2FmdGVyID8gcHJvZHVjdC5wcmljZV9hZnRlciA6IHVuZGVmaW5lZCxcclxuICAgICAgaW1hZ2VVcmw6IGltYWdlVXJsLFxyXG4gICAgICBpc1ByZXNjcmlwdGlvblJlcXVpcmVkOiBmYWxzZSxcclxuICAgICAgaXNBY3RpdmU6IHByb2R1Y3QuYXZhaWxhYmxlX3N0b2NrID4gMCxcclxuICAgICAgY2F0ZWdvcnlJZDogcHJvZHVjdC5jYXRlZ29yeV9pZCxcclxuICAgICAgY2F0ZWdvcnlOYW1lOiAnJyxcclxuICAgICAgY3JlYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXHJcbiAgICAgIHJhbms6IHByb2R1Y3QuaXRlbV9yYW5rLFxyXG4gICAgICBtYXhPcmRlclF1YW50aXR5OiB1bmRlZmluZWQsXHJcbiAgICAgIHN0b2NrOiBzdG9jayxcclxuICAgICAgaXNGYXY6IGZhbHNlLFxyXG4gICAgICBxdWFudGl0eTogMFxyXG4gICAgfTtcclxuICB9XHJcbn1cclxuXHJcbiIsIkBpZiAoaXNMb2FkaW5nKCkgfHwgY2F0ZWdvcmllcygpLmxlbmd0aCA9PT0gMCkge1xyXG4gIDxkaXYgY2xhc3M9XCJmbGV4IGp1c3RpZnktY2VudGVyIGl0ZW1zLWNlbnRlciBweS0yMFwiPlxyXG4gICAgPGRpdiBjbGFzcz1cImFuaW1hdGUtc3BpbiByb3VuZGVkLWZ1bGwgaC0xMiB3LTEyIGJvcmRlci10LTIgYm9yZGVyLWItMiBib3JkZXItW3ZhcigtLWFjY2VudCldXCI+PC9kaXY+XHJcbiAgPC9kaXY+XHJcbn0gQGVsc2UgaWYgKGVycm9yKCkpIHtcclxuICA8ZGl2IGNsYXNzPVwidGV4dC1jZW50ZXIgcHktOCB0ZXh0LXJlZC01MDBcIj5cclxuICAgIHt7IGVycm9yKCkgfX1cclxuICA8L2Rpdj5cclxufSBAZWxzZSB7XHJcbiAgPGRpdiBjbGFzcz1cInB5LThcIj5cclxuICAgIEBmb3IgKGNhdGVnb3J5IG9mIGNhdGVnb3JpZXMoKTsgdHJhY2sgY2F0ZWdvcnkuY2F0ZWdvcnlfaWQ7IGxldCBpID0gJGluZGV4KSB7XHJcbiAgICAgIDwhLS0gQ2F0ZWdvcnkgU2VjdGlvbiAtLT5cclxuICAgICAgPGRpdiBjbGFzcz1cIm1iLThcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udGFpbmVyIHB4LTMgbXgtYXV0byBtYi00XCI+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBqdXN0aWZ5LWJldHdlZW4gaXRlbXMtY2VudGVyXCI+XHJcbiAgICAgICAgICAgIDxoMiBjbGFzcz1cInRleHQtMnhsIG1kOnRleHQtM3hsIGZvbnQtYm9sZCB0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXVwiPlxyXG4gICAgICAgICAgICAgIHt7IGNhdGVnb3J5LmNhdGVnb3J5X25hbWVfZW4gfX1cclxuICAgICAgICAgICAgPC9oMj5cclxuICAgICAgICAgICAgPGEgXHJcbiAgICAgICAgICAgICAgW3JvdXRlckxpbmtdPVwiWycvY2F0ZWdvcnknLCBjYXRlZ29yeS5jYXRlZ29yeV9pZF1cIiBcclxuICAgICAgICAgICAgICBjbGFzcz1cInRleHQtW3ZhcigtLWFjY2VudCldIGhvdmVyOnRleHQtW3ZhcigtLXByaW1hcnkpXSB0ZXh0LXNtIGZvbnQtbWVkaXVtXCI+XHJcbiAgICAgICAgICAgICAgVmlldyBBbGxcclxuICAgICAgICAgICAgPC9hPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgIDwhLS0gUHJvZHVjdHMgQ2Fyb3VzZWwgLS0+XHJcbiAgICAgICAgQGlmIChjYXRlZ29yeS5wcm9kdWN0cyAmJiBjYXRlZ29yeS5wcm9kdWN0cy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udGFpbmVyIHB4LTMgbXgtYXV0byByZWxhdGl2ZVwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2Fyb3VzZWwtd3JhcHBlclwiPlxyXG4gICAgICAgICAgICAgIDxkaXYgXHJcbiAgICAgICAgICAgICAgICBpZD1cImNhcm91c2VsLXt7IGNhdGVnb3J5LmNhdGVnb3J5X2lkIH19XCJcclxuICAgICAgICAgICAgICAgIGNsYXNzPVwiZmxleCBnYXAtNCBwYi00IGNhcm91c2VsLWNvbnRlbnRcIlxyXG4gICAgICAgICAgICAgICAgKHdoZWVsKT1cInByZXZlbnRXaGVlbFNjcm9sbCgkZXZlbnQsICdjYXJvdXNlbC0nICsgY2F0ZWdvcnkuY2F0ZWdvcnlfaWQpXCJcclxuICAgICAgICAgICAgICAgIHN0eWxlPVwidG91Y2gtYWN0aW9uOiBwYW4teDtcIj5cclxuICAgICAgICAgICAgICAgIEBmb3IgKHByb2R1Y3Qgb2YgY2F0ZWdvcnkucHJvZHVjdHM7IHRyYWNrIHByb2R1Y3Quc2t1X2lkKSB7XHJcbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LXNocmluay0wIHctWzE4MHB4XSBtZDp3LVsyNjBweF1cIj5cclxuICAgICAgICAgICAgICAgICAgICA8YXBwLXByb2R1Y3QtY2FyZCBcclxuICAgICAgICAgICAgICAgICAgICAgIFtwcm9kdWN0ZGF0YV09XCJjb252ZXJ0UHJvZHVjdChwcm9kdWN0KVwiIFxyXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJ3LWZ1bGxcIiAvPlxyXG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgICA8IS0tIENhcm91c2VsIE5hdmlnYXRpb24gQXJyb3dzIC0tPlxyXG4gICAgICAgICAgICBAaWYgKGNhdGVnb3J5LnByb2R1Y3RzLmxlbmd0aCA+IDQpIHtcclxuICAgICAgICAgICAgICA8YnV0dG9uXHJcbiAgICAgICAgICAgICAgICAoY2xpY2spPVwic2Nyb2xsTGVmdChjYXRlZ29yeS5jYXRlZ29yeV9pZCwgJ2Nhcm91c2VsLScgKyBjYXRlZ29yeS5jYXRlZ29yeV9pZClcIlxyXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJoaWRkZW4gbWQ6YmxvY2sgYWJzb2x1dGUgbGVmdC00IHRvcC0xLzIgLXRyYW5zbGF0ZS15LTEvMiBiZy1ibGFjay84MCBob3ZlcjpiZy1ibGFjayB0ZXh0LXdoaXRlIHAtMiByb3VuZGVkLWZ1bGwgei0xMCB0cmFuc2l0aW9uLWFsbFwiPlxyXG4gICAgICAgICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtY2hldnJvbi1sZWZ0XCI+PC9pPlxyXG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgIDxidXR0b25cclxuICAgICAgICAgICAgICAgIChjbGljayk9XCJzY3JvbGxSaWdodChjYXRlZ29yeS5jYXRlZ29yeV9pZCwgJ2Nhcm91c2VsLScgKyBjYXRlZ29yeS5jYXRlZ29yeV9pZClcIlxyXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJoaWRkZW4gbWQ6YmxvY2sgYWJzb2x1dGUgcmlnaHQtNCB0b3AtMS8yIC10cmFuc2xhdGUteS0xLzIgYmctYmxhY2svODAgaG92ZXI6YmctYmxhY2sgdGV4dC13aGl0ZSBwLTIgcm91bmRlZC1mdWxsIHotMTAgdHJhbnNpdGlvbi1hbGxcIj5cclxuICAgICAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWNoZXZyb24tcmlnaHRcIj48L2k+XHJcbiAgICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIH0gQGVsc2Uge1xyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtY2VudGVyIHB5LTggdGV4dC1ncmF5LTUwMFwiPlxyXG4gICAgICAgICAgICBObyBwcm9kdWN0cyBhdmFpbGFibGVcclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIH1cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8IS0tIFNob3cgb25lIGJhbm5lciBhZnRlciBlYWNoIGNhdGVnb3J5IC0tPlxyXG4gICAgICBAaWYgKGkgPCBjYXRlZ29yaWVzKCkubGVuZ3RoIC0gMSkge1xyXG4gICAgICAgIEBsZXQgYmFubmVyID0gZ2V0QmFubmVyRm9ySW5kZXgoaSk7XHJcbiAgICAgICAgQGlmIChiYW5uZXIpIHtcclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJweS01IG1iLTggdy1mdWxsXCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGxcIj5cclxuICAgICAgICAgICAgICA8YSBcclxuICAgICAgICAgICAgICAgIFtocmVmXT1cImJhbm5lci5saW5rIHx8ICcjJ1wiIFxyXG4gICAgICAgICAgICAgICAgW3RhcmdldF09XCJiYW5uZXIubGluaz8uc3RhcnRzV2l0aCgnaHR0cCcpID8gJ19ibGFuaycgOiAnX3NlbGYnXCJcclxuICAgICAgICAgICAgICAgIGNsYXNzPVwiYmFubmVyLWxpbmsgYmxvY2sgdy1mdWxsIG92ZXJmbG93LWhpZGRlbiByb3VuZGVkLXhsIHB4LTQgbWQ6cHgtOCBsZzpweC0xMiBncm91cFwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJhbm5lci1pbWFnZS13cmFwcGVyIHJlbGF0aXZlIG92ZXJmbG93LWhpZGRlbiByb3VuZGVkLXhsXCI+XHJcbiAgICAgICAgICAgICAgICAgIDxpbWcgXHJcbiAgICAgICAgICAgICAgICAgICAgW3NyY109XCJnZXRCYW5uZXJJbWFnZVVybChiYW5uZXIuaW1hZ2VVcmwpXCIgXHJcbiAgICAgICAgICAgICAgICAgICAgW2FsdF09XCJiYW5uZXIudGl0bGVcIlxyXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiYmFubmVyLWltYWdlIHctZnVsbCBoLWF1dG8gb2JqZWN0LWNvbnRhaW4gdHJhbnNpdGlvbi10cmFuc2Zvcm0gZHVyYXRpb24tNTAwXCJcclxuICAgICAgICAgICAgICAgICAgICBsb2FkaW5nPVwibGF6eVwiXHJcbiAgICAgICAgICAgICAgICAgICAgKGVycm9yKT1cIiRldmVudC50YXJnZXQuc3JjPSdhc3NldHMvaW1hZ2VzL3BsYWNlaG9sZGVyLmpwZydcIiAvPlxyXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmFubmVyLW92ZXJsYXkgYWJzb2x1dGUgaW5zZXQtMCBiZy1ibGFjay8wIGdyb3VwLWhvdmVyOmJnLWJsYWNrLzEwIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTUwMFwiPjwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9hPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfVxyXG4gIDwvZGl2PlxyXG59XHJcblxyXG4iLCJpbXBvcnQgeyBpbmplY3QgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgQ2FuQWN0aXZhdGVGbiwgUm91dGVyIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuXHJcbmNvbnN0IFJPTEVfQ0xBSU1fS0VZUyA9IFtcclxuICAncm9sZScsXHJcbiAgJ3JvbGVzJyxcclxuICAnaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlJyxcclxuICAnaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlcycsXHJcbl07XHJcblxyXG5mdW5jdGlvbiBwYXJzZVRva2VuKHRva2VuOiBzdHJpbmcpOiBSZWNvcmQ8c3RyaW5nLCBhbnk+IHwgbnVsbCB7XHJcbiAgaWYgKCF0b2tlbi5pbmNsdWRlcygnLicpKSB7XHJcbiAgICByZXR1cm4gbnVsbDtcclxuICB9XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IGJhc2U2NFVybCA9IHRva2VuLnNwbGl0KCcuJylbMV07XHJcbiAgICBjb25zdCBiYXNlNjQgPSBiYXNlNjRVcmwucmVwbGFjZSgvLS9nLCAnKycpLnJlcGxhY2UoL18vZywgJy8nKTtcclxuICAgIGNvbnN0IGpzb25QYXlsb2FkID0gZGVjb2RlVVJJQ29tcG9uZW50KFxyXG4gICAgICBhdG9iKGJhc2U2NClcclxuICAgICAgICAuc3BsaXQoJycpXHJcbiAgICAgICAgLm1hcCgoYykgPT4gJyUnLmNvbmNhdCgoJzAwJyArIGMuY2hhckNvZGVBdCgwKS50b1N0cmluZygxNikpLnNsaWNlKC0yKSkpXHJcbiAgICAgICAgLmpvaW4oJycpXHJcbiAgICApO1xyXG4gICAgcmV0dXJuIEpTT04ucGFyc2UoanNvblBheWxvYWQpO1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zb2xlLmVycm9yKCdGYWlsZWQgdG8gcGFyc2UgSldUIHRva2VuIHBheWxvYWQnLCBlcnJvcik7XHJcbiAgICByZXR1cm4gbnVsbDtcclxuICB9XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGhhc0FkbWluUm9sZSh0b2tlbjogc3RyaW5nIHwgbnVsbCk6IGJvb2xlYW4ge1xyXG4gIGlmICghdG9rZW4pIHtcclxuICAgIHJldHVybiBmYWxzZTtcclxuICB9XHJcblxyXG4gIGNvbnN0IHBheWxvYWQgPSBwYXJzZVRva2VuKHRva2VuKTtcclxuICBpZiAoIXBheWxvYWQpIHtcclxuICAgIHJldHVybiBmYWxzZTtcclxuICB9XHJcblxyXG4gIGxldCByb2xlczogc3RyaW5nW10gPSBbXTtcclxuXHJcbiAgZm9yIChjb25zdCBrZXkgb2YgUk9MRV9DTEFJTV9LRVlTKSB7XHJcbiAgICBjb25zdCB2YWx1ZSA9IHBheWxvYWRba2V5XTtcclxuICAgIGlmICghdmFsdWUpIHtcclxuICAgICAgY29udGludWU7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKEFycmF5LmlzQXJyYXkodmFsdWUpKSB7XHJcbiAgICAgIHJvbGVzID0gdmFsdWU7XHJcbiAgICAgIGJyZWFrO1xyXG4gICAgfVxyXG5cclxuICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICdzdHJpbmcnKSB7XHJcbiAgICAgIC8vIFJvbGVzIG1heSBiZSBjb21tYSBzZXBhcmF0ZWQgb3IgYSBzaW5nbGUgdmFsdWVcclxuICAgICAgcm9sZXMgPSB2YWx1ZS5zcGxpdCgnLCcpLm1hcCgocm9sZSkgPT4gcm9sZS50cmltKCkpO1xyXG4gICAgICBicmVhaztcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJldHVybiByb2xlcy5zb21lKChyb2xlKSA9PiByb2xlPy50b0xvd2VyQ2FzZSgpID09PSAnYWRtaW4nKTtcclxufVxyXG5cclxuLyoqXHJcbiAqIEd1YXJkIHRvIHJlc3RyaWN0IGFkbWluLW9ubHkgcm91dGVzLlxyXG4gKiBWZXJpZmllcyBKV1QgdG9rZW4gZXhpc3RzIGluIGxvY2FsIHN0b3JhZ2UgYW5kIGNvbnRhaW5zIHRoZSBBZG1pbiByb2xlLlxyXG4gKi9cclxuZXhwb3J0IGNvbnN0IGFkbWluR3VhcmQ6IENhbkFjdGl2YXRlRm4gPSAoX3JvdXRlLCBzdGF0ZSkgPT4ge1xyXG4gIGNvbnN0IHJvdXRlciA9IGluamVjdChSb3V0ZXIpO1xyXG4gIGNvbnN0IHRva2VuID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3Rva2VuJyk7XHJcblxyXG4gIGlmICghdG9rZW4pIHtcclxuICAgIHJvdXRlci5uYXZpZ2F0ZShbJy9sb2dpbiddLCB7XHJcbiAgICAgIHF1ZXJ5UGFyYW1zOiB7IHJldHVyblVybDogc3RhdGUudXJsIH0sXHJcbiAgICB9KTtcclxuICAgIHJldHVybiBmYWxzZTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGlzQWRtaW4gPSBoYXNBZG1pblJvbGUodG9rZW4pO1xyXG5cclxuICBpZiAoIWlzQWRtaW4pIHtcclxuICAgIHJvdXRlci5uYXZpZ2F0ZShbJy9ob21lJ10pO1xyXG4gICAgcmV0dXJuIGZhbHNlO1xyXG4gIH1cclxuXHJcbiAgcmV0dXJuIHRydWU7XHJcbn07XHJcbiIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBSb3V0ZXJMaW5rIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnYXBwLW5vdC1mb3VuZCcsXHJcbiAgaW1wb3J0czogW1JvdXRlckxpbmtdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9ub3QtZm91bmQuaHRtbCcsXHJcbiAgc3R5bGVVcmw6ICcuL25vdC1mb3VuZC5jc3MnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgTm90Rm91bmQge31cclxuIiwiPG1haW4gY2xhc3M9XCJncmlkIG1pbi1oLWZ1bGwgcGxhY2UtaXRlbXMtY2VudGVyIGJnLXdoaXRlIHB4LTYgcHktMjQgc206cHktMzIgbGc6cHgtOFwiPlxyXG4gIDxkaXYgY2xhc3M9XCJ0ZXh0LWNlbnRlclwiPlxyXG4gICAgPHAgY2xhc3M9XCJ0ZXh0LWJhc2UgZm9udC1zZW1pYm9sZCB0ZXh0LXJvY2stYmx1ZVwiPjQwNDwvcD5cclxuICAgIDxoMSBjbGFzcz1cIm10LTQgdGV4dC01eGwgZm9udC1zZW1pYm9sZCB0cmFja2luZy10aWdodCB0ZXh0LWJhbGFuY2UgdGV4dC1ncmF5LTkwMCBzbTp0ZXh0LTd4bFwiPlBhZ2Ugbm90IGZvdW5kPC9oMT5cclxuICAgIDxwIGNsYXNzPVwibXQtNiB0ZXh0LWxnIGZvbnQtbWVkaXVtIHRleHQtcHJldHR5IHRleHQtZ3JheS01MDAgc206dGV4dC14bC84XCI+U29ycnksIHdlIGNvdWxkbuKAmXQgZmluZCB0aGUgcGFnZSB5b3XigJlyZVxyXG4gICAgICBsb29raW5nIGZvci48L3A+XHJcbiAgICA8ZGl2IGNsYXNzPVwibXQtMTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgZ2FwLXgtNlwiPlxyXG4gICAgICA8YSBocmVmPVwiI1wiXHJcbiAgICAgICAgY2xhc3M9XCJyb3VuZGVkLW1kIGJnLXJvY2stYmx1ZSBweC0zLjUgcHktMi41IHRleHQtc20gZm9udC1zZW1pYm9sZCB0ZXh0LXdoaXRlIHNoYWRvdy14cyBob3ZlcjpiZy1saWdodC1ibHVlIGhvdmVyOnRleHQtYmxhY2sgZm9jdXMtdmlzaWJsZTpvdXRsaW5lLTIgZm9jdXMtdmlzaWJsZTpvdXRsaW5lLW9mZnNldC0yIGZvY3VzLXZpc2libGU6b3V0bGluZS1yb2NrYmctcm9jay1ibHVlIGN1cnNvci1wb2ludGVyXCI+R29cclxuICAgICAgICBiYWNrIGhvbWU8L2E+XHJcblxyXG4gICAgPC9kaXY+XHJcbiAgPC9kaXY+XHJcbjwvbWFpbj5cclxuIiwiaW1wb3J0IHsgUm91dGVzIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcclxuaW1wb3J0IHsgU2luZ2xlUHJvZHVjdCB9IGZyb20gJy4vY29tcG9uZW50cy9wYWdlcy9zaW5nbGUtcHJvZHVjdC9zaW5nbGUtcHJvZHVjdCc7XHJcbmltcG9ydCB7IEhvbWUgfSBmcm9tICcuL2NvbXBvbmVudHMvcGFnZXMvaG9tZS9ob21lJztcclxuaW1wb3J0IHsgYWRtaW5HdWFyZCB9IGZyb20gJy4vZ3VhcmRzL2FkbWluLmd1YXJkJztcclxuaW1wb3J0IHsgbm90IH0gZnJvbSAncnhqcy9pbnRlcm5hbC91dGlsL25vdCc7XHJcbmltcG9ydCB7IE5vdEZvdW5kIH0gZnJvbSAnLi9jb21wb25lbnRzL3BhZ2VzL25vdC1mb3VuZC9ub3QtZm91bmQnO1xyXG5cclxuZXhwb3J0IGNvbnN0IHJvdXRlczogUm91dGVzID0gW1xyXG4gIHtcclxuICAgIHBhdGg6ICcnLFxyXG4gICAgcmVkaXJlY3RUbzogJ2hvbWUnLFxyXG4gICAgcGF0aE1hdGNoOiAnZnVsbCcsXHJcbiAgfSxcclxuICB7IHBhdGg6ICdob21lJywgY29tcG9uZW50OiBIb21lIH0sXHJcbiAgeyBwYXRoOiAncHJvZHVjdC1kZXRhaWxzLzppZCcsIGNvbXBvbmVudDogU2luZ2xlUHJvZHVjdCB9LFxyXG4gIC8vIExlZ2FjeSByb3V0ZSAtIGtlZXAgZm9yIGJhY2t3YXJkIGNvbXBhdGliaWxpdHlcclxuICB7IHBhdGg6ICdzaW5nbGVwcm9kdWN0LzppZCcsIGNvbXBvbmVudDogU2luZ2xlUHJvZHVjdCB9LFxyXG5cclxuICB7XHJcbiAgICBwYXRoOiAnbG9naW4nLFxyXG4gICAgbG9hZENvbXBvbmVudDogKCkgPT4gaW1wb3J0KCcuL2NvbXBvbmVudHMvYXV0aC9sb2dpbi9sb2dpbicpLnRoZW4oKG0pID0+IG0uTG9naW4pLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgcGF0aDogJ2Fib3V0JyxcclxuICAgIGxvYWRDb21wb25lbnQ6ICgpID0+IGltcG9ydCgnLi9jb21wb25lbnRzL3BhZ2VzL2Fib3V0L2Fib3V0JykudGhlbigobSkgPT4gbS5BYm91dCksXHJcbiAgfSxcclxuICB7XHJcbiAgICBwYXRoOiAnY29udGFjdCcsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PiBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9jb250YWN0L2NvbnRhY3QnKS50aGVuKChtKSA9PiBtLkNvbnRhY3QpLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgcGF0aDogJ2NhcnQnLFxyXG4gICAgbG9hZENvbXBvbmVudDogKCkgPT4gaW1wb3J0KCcuL2NvbXBvbmVudHMvcGFnZXMvY2FydC9jYXJ0JykudGhlbigobSkgPT4gbS5DYXJ0Q29tcG9uZW50KSxcclxuICB9LFxyXG4gIHtcclxuICAgIHBhdGg6ICdmYXZvcml0ZScsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9mYXZvdXJpdGVzL2Zhdm91cml0ZXMnKS50aGVuKChtKSA9PiBtLkZhdm91cml0ZXNDb21wb25lbnQpLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgcGF0aDogJ2NoZWNrb3V0JyxcclxuICAgIGxvYWRDb21wb25lbnQ6ICgpID0+XHJcbiAgICAgIGltcG9ydCgnLi9jb21wb25lbnRzL3BhZ2VzL2NoZWNrb3V0L2NoZWNrb3V0JykudGhlbigobSkgPT4gbS5DaGVja291dENvbXBvbmVudCksXHJcbiAgfSxcclxuICB7XHJcbiAgICBwYXRoOiAncHJvZmlsZScsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9wcm9maWxlL3Byb2ZpbGUnKS50aGVuKChtKSA9PiBtLlByb2ZpbGVDb21wb25lbnQpLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgcGF0aDogJ3JlZ2lzdGVyJyxcclxuICAgIGxvYWRDb21wb25lbnQ6ICgpID0+IGltcG9ydCgnLi9jb21wb25lbnRzL2F1dGgvcmVnaXN0ZXIvcmVnaXN0ZXInKS50aGVuKChtKSA9PiBtLlJlZ2lzdGVyKSxcclxuICB9LFxyXG4gIHtcclxuICAgIHBhdGg6ICdyZWNvbW1lbmRhdGlvbicsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9yZWNvbW1lbmRhdGlvbi9yZWNvbW1lbmRhdGlvbicpLnRoZW4oXHJcbiAgICAgICAgKG0pID0+IG0uUmVjb21tZW5kYXRpb25Db21wb25lbnRcclxuICAgICAgKSxcclxuICB9LFxyXG4gIHtcclxuICAgIHBhdGg6ICdhZG1pbi9wcm9kdWN0cycsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9hZG1pbi9hZG1pbi1wcm9kdWN0cy9hZG1pbi1wcm9kdWN0cycpLnRoZW4oXHJcbiAgICAgICAgKG0pID0+IG0uQWRtaW5Qcm9kdWN0c0NvbXBvbmVudFxyXG4gICAgICApLFxyXG4gICAgY2FuQWN0aXZhdGU6IFthZG1pbkd1YXJkXSxcclxuICB9LFxyXG4gIHtcclxuICAgIHBhdGg6ICdhZG1pbi9kYXNoYm9hcmQnLFxyXG4gICAgbG9hZENvbXBvbmVudDogKCkgPT5cclxuICAgICAgaW1wb3J0KCcuL2NvbXBvbmVudHMvcGFnZXMvYWRtaW4vYWRtaW4tZGFzaGJvYXJkL2FkbWluLWRhc2hib2FyZCcpLnRoZW4oXHJcbiAgICAgICAgKG0pID0+IG0uQWRtaW5EYXNoYm9hcmRDb21wb25lbnRcclxuICAgICAgKSxcclxuICAgIGNhbkFjdGl2YXRlOiBbYWRtaW5HdWFyZF0sXHJcbiAgfSxcclxuICB7XHJcbiAgICBwYXRoOiAnYWRtaW4vYmFubmVycycsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9hZG1pbi9hZG1pbi1iYW5uZXJzL2FkbWluLWJhbm5lcnMnKS50aGVuKFxyXG4gICAgICAgIChtKSA9PiBtLkFkbWluQmFubmVyc0NvbXBvbmVudFxyXG4gICAgICApLFxyXG4gICAgY2FuQWN0aXZhdGU6IFthZG1pbkd1YXJkXSxcclxuICB9LFxyXG4gIHtcclxuICAgIHBhdGg6ICdhZG1pbi9vcmRlcnMnLFxyXG4gICAgbG9hZENvbXBvbmVudDogKCkgPT5cclxuICAgICAgaW1wb3J0KCcuL2NvbXBvbmVudHMvcGFnZXMvYWRtaW4vYWRtaW4tb3JkZXJzL2FkbWluLW9yZGVycycpLnRoZW4oXHJcbiAgICAgICAgKG0pID0+IG0uQWRtaW5PcmRlcnNDb21wb25lbnRcclxuICAgICAgKSxcclxuICAgIGNhbkFjdGl2YXRlOiBbYWRtaW5HdWFyZF0sXHJcbiAgfSxcclxuICB7XHJcbiAgICBwYXRoOiAnT3BlcmF0aW9uVGVhbURhc2hib2FyZCcsXHJcbiAgICByZWRpcmVjdFRvOiAnL2FkbWluL29yZGVycycsXHJcbiAgICBwYXRoTWF0Y2g6ICdmdWxsJyxcclxuICB9LFxyXG4gIHtcclxuICAgIHBhdGg6ICdwcm9kdWN0cycsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9wcm9kdWN0cy9wcm9kdWN0cycpLnRoZW4oKG0pID0+IG0uUHJvZHVjdHNDb21wb25lbnQpLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgcGF0aDogJ2NhdGVnb3J5LzppZCcsXHJcbiAgICBsb2FkQ29tcG9uZW50OiAoKSA9PlxyXG4gICAgICBpbXBvcnQoJy4vY29tcG9uZW50cy9wYWdlcy9jYXRlZ29yeS1kZXRhaWxzL2NhdGVnb3J5LWRldGFpbHMnKS50aGVuKFxyXG4gICAgICAgIChtKSA9PiBtLkNhdGVnb3J5RGV0YWlsc0NvbXBvbmVudFxyXG4gICAgICApLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgcGF0aDogJyoqJyxcclxuICAgIGNvbXBvbmVudDogTm90Rm91bmQsXHJcbiAgfSxcclxuXTtcclxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBzaWduYWwsIGluamVjdCwgT25Jbml0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IFJvdXRlck91dGxldCB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XHJcbmltcG9ydCB7IEZvb3RlciB9IGZyb20gJy4vc2hhcmVkL2Zvb3Rlci9mb290ZXInO1xyXG5pbXBvcnQgeyBOYXYgfSBmcm9tICcuL3NoYXJlZC9uYXYvbmF2JztcclxuaW1wb3J0IHsgVGhlbWVTZXJ2aWNlIH0gZnJvbSAnLi9zZXJ2aWNlcy90aGVtZS5zZXJ2aWNlJztcclxuaW1wb3J0IHsgTm90aWZpY2F0aW9uU2VydmljZSB9IGZyb20gJy4vc2VydmljZXMvbm90aWZpY2F0aW9uLnNlcnZpY2UnO1xyXG5cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdhcHAtcm9vdCcsXHJcbiAgaW1wb3J0czogW1JvdXRlck91dGxldCwgTmF2LCBGb290ZXJdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9hcHAuaHRtbCcsXHJcbiAgc3R5bGVVcmxzOiBbJy4vYXBwLmNzcyddLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgQXBwIGltcGxlbWVudHMgT25Jbml0IHtcclxuICBwcm90ZWN0ZWQgcmVhZG9ubHkgdGl0bGUgPSBzaWduYWwoJ0lUSS1Gcm9udCcpO1xyXG4gIHByaXZhdGUgdGhlbWVTZXJ2aWNlID0gaW5qZWN0KFRoZW1lU2VydmljZSk7XHJcbiAgcHJpdmF0ZSBub3RpZmljYXRpb25TZXJ2aWNlID0gaW5qZWN0KE5vdGlmaWNhdGlvblNlcnZpY2UpO1xyXG5cclxuICBuZ09uSW5pdCgpIHtcclxuICAgIC8vIFRoZW1lIHNlcnZpY2UgaXMgaW5pdGlhbGl6ZWQgYXV0b21hdGljYWxseSB2aWEgY29uc3RydWN0b3JcclxuICAgIC8vIFRoaXMgZW5zdXJlcyB0aGUgdGhlbWUgaXMgYXBwbGllZCBvbiBhcHAgbG9hZFxyXG4gIH1cclxufVxyXG4iLCI8YXBwLW5hdiAvPlxyXG48cm91dGVyLW91dGxldCAvPlxyXG48YXBwLWZvb3RlciAvPlxyXG4iLCJpbXBvcnQgeyBDb21wb25lbnQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnYXBwLWZvb3RlcicsXHJcbiAgaW1wb3J0czogW10sXHJcbiAgdGVtcGxhdGVVcmw6ICcuL2Zvb3Rlci5odG1sJyxcclxuICBzdHlsZVVybDogJy4vZm9vdGVyLmNzcydcclxufSlcclxuZXhwb3J0IGNsYXNzIEZvb3RlciB7XHJcblxyXG59XHJcbiIsIjxmb290ZXIgY2xhc3M9XCJiZy1ncmFkaWVudC10by1iciBmcm9tLVt2YXIoLS1wcmltYXJ5KV0gdG8tW3ZhcigtLW5ldXRyYWwpXSBkYXJrOmJnLVt2YXIoLS1iZy1wcmltYXJ5KV0gZGFyazpib3JkZXItdCBkYXJrOmJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gdGV4dC13aGl0ZSBkYXJrOnRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIHB5LTEwIG1kOnB5LTEyIG10LWF1dG8gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tNTAwXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPlxyXG4gIDxkaXYgY2xhc3M9XCJjb250YWluZXIgbXgtYXV0byBweC00XCI+XHJcbiAgICBcclxuICAgIDxkaXYgY2xhc3M9XCJncmlkIGdyaWQtY29scy0xIG1kOmdyaWQtY29scy0yIGxnOmdyaWQtY29scy00IGdhcC04IG1iLThcIj5cclxuICAgICAgXHJcbiAgICAgIDxkaXY+XHJcbiAgICAgICAgPGg0IGNsYXNzPVwidGV4dC14bCBmb250LWJvbGQgbWItNCB0ZXh0LVt2YXIoLS1oaWdobGlnaHQpXSBkYXJrOnRleHQtW3ZhcigtLWFjY2VudCldXCI+Q2FyZSBab25lPC9oND5cclxuICAgICAgICA8cCBjbGFzcz1cInRleHQtd2hpdGUvOTAgZGFyazp0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldXCI+WW91ciB0cnVzdGVkIGhlYWx0aGNhcmUgcGFydG5lci48L3A+XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgPGRpdj5cclxuICAgICAgICA8aDQgY2xhc3M9XCJ0ZXh0LXhsIGZvbnQtYm9sZCBtYi00IHRleHQtW3ZhcigtLWhpZ2hsaWdodCldIGRhcms6dGV4dC1bdmFyKC0tYWNjZW50KV1cIj5Db250YWN0IFVzPC9oND5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwic3BhY2UteS0zXCI+XHJcbiAgICAgICAgICA8cCBjbGFzcz1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yIHRleHQtd2hpdGUvOTAgZGFyazp0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIGhvdmVyOnRleHQtW3ZhcigtLWhpZ2hsaWdodCldIGRhcms6aG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1jb2xvcnMgZHVyYXRpb24tMjAwXCI+XHJcbiAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWVudmVsb3BlIHctNCB0ZXh0LVt2YXIoLS1hY2NlbnQpXVwiPjwvaT5cclxuICAgICAgICAgICAgaW5mb0BjYXJlem9uZS5jb21cclxuICAgICAgICAgIDwvcD5cclxuICAgICAgICAgIDxwIGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTIgdGV4dC13aGl0ZS85MCBkYXJrOnRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV0gaG92ZXI6dGV4dC1bdmFyKC0taGlnaGxpZ2h0KV0gZGFyazpob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWNvbG9ycyBkdXJhdGlvbi0yMDBcIj5cclxuICAgICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtcGhvbmUgdy00IHRleHQtW3ZhcigtLWFjY2VudCldXCI+PC9pPlxyXG4gICAgICAgICAgICArMSAyMzQgNTY3IDg5MFxyXG4gICAgICAgICAgPC9wPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIDxkaXY+XHJcbiAgICAgICAgPGg0IGNsYXNzPVwidGV4dC14bCBmb250LWJvbGQgbWItNCB0ZXh0LVt2YXIoLS1oaWdobGlnaHQpXSBkYXJrOnRleHQtW3ZhcigtLWFjY2VudCldXCI+UXVpY2sgTGlua3M8L2g0PlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzcGFjZS15LTJcIj5cclxuICAgICAgICAgIDxhIHJvdXRlckxpbms9XCIvYWJvdXRcIiBjbGFzcz1cImJsb2NrIHRleHQtd2hpdGUvOTAgZGFyazp0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIGhvdmVyOnRleHQtW3ZhcigtLWhpZ2hsaWdodCldIGRhcms6aG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1jb2xvcnMgZHVyYXRpb24tMjAwIGhvdmVyOnRyYW5zbGF0ZS14LTEgaW5saW5lLWJsb2NrXCI+XHJcbiAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWNoZXZyb24tcmlnaHQgdGV4dC14cyBtci0yIHRleHQtW3ZhcigtLWFjY2VudCldXCI+PC9pPkFib3V0IFVzXHJcbiAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICA8YSByb3V0ZXJMaW5rPVwiL2NvbnRhY3RcIiBjbGFzcz1cImJsb2NrIHRleHQtd2hpdGUvOTAgZGFyazp0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIGhvdmVyOnRleHQtW3ZhcigtLWhpZ2hsaWdodCldIGRhcms6aG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1jb2xvcnMgZHVyYXRpb24tMjAwIGhvdmVyOnRyYW5zbGF0ZS14LTEgaW5saW5lLWJsb2NrXCI+XHJcbiAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFzIGZhLWNoZXZyb24tcmlnaHQgdGV4dC14cyBtci0yIHRleHQtW3ZhcigtLWFjY2VudCldXCI+PC9pPkNvbnRhY3RcclxuICAgICAgICAgIDwvYT5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8ZGl2PlxyXG4gICAgICAgIDxoNCBjbGFzcz1cInRleHQteGwgZm9udC1ib2xkIG1iLTQgdGV4dC1bdmFyKC0taGlnaGxpZ2h0KV0gZGFyazp0ZXh0LVt2YXIoLS1hY2NlbnQpXVwiPkZvbGxvdyBVczwvaDQ+XHJcbiAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LXdoaXRlLzkwIGRhcms6dGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBtYi00XCI+U3RheSBjb25uZWN0ZWQgd2l0aCB1czwvcD5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBnYXAtM1wiPlxyXG4gICAgICAgICAgPGEgaHJlZj1cIiNcIiBjbGFzcz1cInctMTAgaC0xMCBiZy13aGl0ZS8xMCBkYXJrOmJnLVt2YXIoLS1iZy1zZWNvbmRhcnkpXSBob3ZlcjpiZy1bdmFyKC0tYWNjZW50KV0gdGV4dC13aGl0ZSBkYXJrOnRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIHJvdW5kZWQtZnVsbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgaG92ZXI6c2NhbGUtMTEwIGhvdmVyOnJvdGF0ZS01IGJvcmRlciBib3JkZXItd2hpdGUvMjAgZGFyazpib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildXCIgdGl0bGU9XCJGYWNlYm9va1wiPlxyXG4gICAgICAgICAgICA8aSBjbGFzcz1cImZhYiBmYS1mYWNlYm9vay1mIHRleHQtc21cIj48L2k+XHJcbiAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICA8YSBocmVmPVwiI1wiIGNsYXNzPVwidy0xMCBoLTEwIGJnLXdoaXRlLzEwIGRhcms6YmctW3ZhcigtLWJnLXNlY29uZGFyeSldIGhvdmVyOmJnLVt2YXIoLS1hY2NlbnQpXSB0ZXh0LXdoaXRlIGRhcms6dGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gcm91bmRlZC1mdWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBob3ZlcjpzY2FsZS0xMTAgaG92ZXI6cm90YXRlLTUgYm9yZGVyIGJvcmRlci13aGl0ZS8yMCBkYXJrOmJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV1cIiB0aXRsZT1cIkluc3RhZ3JhbVwiPlxyXG4gICAgICAgICAgICA8aSBjbGFzcz1cImZhYiBmYS1pbnN0YWdyYW0gdGV4dC1zbVwiPjwvaT5cclxuICAgICAgICAgIDwvYT5cclxuICAgICAgICAgIDxhIGhyZWY9XCIjXCIgY2xhc3M9XCJ3LTEwIGgtMTAgYmctd2hpdGUvMTAgZGFyazpiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gaG92ZXI6YmctW3ZhcigtLWFjY2VudCldIHRleHQtd2hpdGUgZGFyazp0ZXh0LVt2YXIoLS10ZXh0LXByaW1hcnkpXSByb3VuZGVkLWZ1bGwgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGhvdmVyOnNjYWxlLTExMCBob3Zlcjpyb3RhdGUtNSBib3JkZXIgYm9yZGVyLXdoaXRlLzIwIGRhcms6Ym9yZGVyLVt2YXIoLS1ib3JkZXItY29sb3IpXVwiIHRpdGxlPVwiVHdpdHRlclwiPlxyXG4gICAgICAgICAgICA8aSBjbGFzcz1cImZhYiBmYS10d2l0dGVyIHRleHQtc21cIj48L2k+XHJcbiAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICA8YSBocmVmPVwiI1wiIGNsYXNzPVwidy0xMCBoLTEwIGJnLXdoaXRlLzEwIGRhcms6YmctW3ZhcigtLWJnLXNlY29uZGFyeSldIGhvdmVyOmJnLVt2YXIoLS1hY2NlbnQpXSB0ZXh0LXdoaXRlIGRhcms6dGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV0gcm91bmRlZC1mdWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBob3ZlcjpzY2FsZS0xMTAgaG92ZXI6cm90YXRlLTUgYm9yZGVyIGJvcmRlci13aGl0ZS8yMCBkYXJrOmJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV1cIiB0aXRsZT1cIkxpbmtlZEluXCI+XHJcbiAgICAgICAgICAgIDxpIGNsYXNzPVwiZmFiIGZhLWxpbmtlZGluLWluIHRleHQtc21cIj48L2k+XHJcbiAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICBcclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgPC9kaXY+XHJcblxyXG4gICAgPGRpdiBjbGFzcz1cImJvcmRlci10IGJvcmRlci13aGl0ZS8yMCBkYXJrOmJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gcHQtNiB0ZXh0LWNlbnRlclwiPlxyXG4gICAgICA8cCBjbGFzcz1cInRleHQtd2hpdGUvODAgZGFyazp0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldXCI+JmNvcHk7IDIwMjQgQ2FyZSBab25lLiBBbGwgcmlnaHRzIHJlc2VydmVkLjwvcD5cclxuICAgIDwvZGl2PlxyXG5cclxuICA8L2Rpdj5cclxuPC9mb290ZXI+IiwiaW1wb3J0IHsgQ29tcG9uZW50LCBpbmplY3QsIHNpZ25hbCwgY29tcHV0ZWQsIFZpZXdDaGlsZCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBSb3V0ZXIsIFJvdXRlckxpbmsgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xyXG5pbXBvcnQgeyBOZ0NsYXNzIH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcclxuaW1wb3J0IHsgQ2FydFNlcnYgfSBmcm9tICcuLi8uLi9zZXJ2aWNlcy9jYXJ0LXNlcnYnO1xyXG5pbXBvcnQgeyBGYXZTZXJ2IH0gZnJvbSAnLi4vLi4vc2VydmljZXMvZmF2LXNlcnYnO1xyXG5pbXBvcnQgeyBIb21lU2VydiB9IGZyb20gJy4uLy4uL3NlcnZpY2VzL2hvbWUtc2Vydic7XHJcbmltcG9ydCB7IFRoZW1lU2VydmljZSB9IGZyb20gJy4uLy4uL3NlcnZpY2VzL3RoZW1lLnNlcnZpY2UnO1xyXG5pbXBvcnQgeyBBdXRoIH0gZnJvbSAnLi4vLi4vc2VydmljZXMvYXV0aCc7XHJcbmltcG9ydCB7IE5vdGlmaWNhdGlvblNlcnZpY2UgfSBmcm9tICcuLi8uLi9zZXJ2aWNlcy9ub3RpZmljYXRpb24uc2VydmljZSc7XHJcbmltcG9ydCB7IFNlYXJjaE1vZGFsIH0gZnJvbSAnLi4vc2VhcmNoLW1vZGFsL3NlYXJjaC1tb2RhbCc7XHJcbmltcG9ydCB7IENhdGVnb3J5LCBIb21ldHMgfSBmcm9tICcuLi8uLi90eXBlcy9Ib21ldHMnO1xyXG5cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdhcHAtbmF2JyxcclxuICBpbXBvcnRzOiBbUm91dGVyTGluaywgTmdDbGFzcywgU2VhcmNoTW9kYWxdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9uYXYuaHRtbCcsXHJcbiAgc3R5bGVVcmw6ICcuL25hdi5jc3MnLFxyXG59KVxyXG5leHBvcnQgY2xhc3MgTmF2IHtcclxuICBAVmlld0NoaWxkKFNlYXJjaE1vZGFsKSBzZWFyY2hNb2RhbCE6IFNlYXJjaE1vZGFsO1xyXG4gIFxyXG4gIGlzT3Blbk1lbnUgPSBzaWduYWwoZmFsc2UpO1xyXG4gIGFjdGl2ZURyb3Bkb3duTWVudSA9IHNpZ25hbDxzdHJpbmcgfCBudWxsPihudWxsKTtcclxuICBjYXJ0c2VydiA9IGluamVjdChDYXJ0U2Vydik7XHJcbiAgZmF2c2VydiA9IGluamVjdChGYXZTZXJ2KTtcclxuICBob21lU2VydiA9IGluamVjdChIb21lU2Vydik7XHJcbiAgdGhlbWVTZXJ2aWNlID0gaW5qZWN0KFRoZW1lU2VydmljZSk7XHJcbiAgYXV0aFNlcnZpY2UgPSBpbmplY3QoQXV0aCk7XHJcbiAgbm90aWZpY2F0aW9uU2VydmljZSA9IGluamVjdChOb3RpZmljYXRpb25TZXJ2aWNlKTtcclxuICBjYXRlZ29yaWVzID0gc2lnbmFsPENhdGVnb3J5W10+KFtdKTtcclxuXHJcbiAgLy8gQ29tcHV0ZWQgc2lnbmFsIGZvciBsb2dvIHBhdGggdGhhdCByZWFjdHMgdG8gdGhlbWUgY2hhbmdlc1xyXG4gIGxvZ29QYXRoID0gY29tcHV0ZWQoKCkgPT4gXHJcbiAgICB0aGlzLnRoZW1lU2VydmljZS5pc0RhcmtNb2RlKCkgXHJcbiAgICAgID8gJy9MaWdodExvZ28ucG5nJyBcclxuICAgICAgOiAnL2Fzc2V0cy9pbWFnZXMvbG9nby5wbmcnXHJcbiAgKTtcclxuXHJcbiAgaG9tZURhdGEgPSB0aGlzLmhvbWVTZXJ2LmdldEhvbWVEYXRhKCkuc3Vic2NyaWJlKChyZXM6IEhvbWV0cykgPT4ge1xyXG4gICAgdGhpcy5jYXRlZ29yaWVzLnNldChyZXMuY2F0ZWdvcmllcyk7XHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgcm91dGVyOiBSb3V0ZXIpIHt9XHJcblxyXG4gIG9wZW5Ub2dnbGUoKSB7XHJcbiAgICB0aGlzLmlzT3Blbk1lbnUuc2V0KCF0aGlzLmlzT3Blbk1lbnUoKSk7XHJcbiAgfVxyXG5cclxuICBzZXREcm9wZG93bk1lbnUobWVudTogc3RyaW5nIHwgbnVsbCkge1xyXG4gICAgaWYgKG1lbnUgPT0gdGhpcy5hY3RpdmVEcm9wZG93bk1lbnUoKSkgdGhpcy5hY3RpdmVEcm9wZG93bk1lbnUuc2V0KG51bGwpO1xyXG4gICAgZWxzZSB0aGlzLmFjdGl2ZURyb3Bkb3duTWVudS5zZXQobWVudSk7XHJcbiAgfVxyXG4gIGdvVG9Qcm9maWxlKCkge1xyXG4gICAgdGhpcy5yb3V0ZXIubmF2aWdhdGUoWycvUHJvZmlsZSddKTtcclxuICB9XHJcblxyXG4gIHRvZ2dsZVRoZW1lKCkge1xyXG4gICAgdGhpcy50aGVtZVNlcnZpY2UudG9nZ2xlVGhlbWUoKTtcclxuICB9XHJcblxyXG4gIG9wZW5TZWFyY2goKSB7XHJcbiAgICB0aGlzLnNlYXJjaE1vZGFsPy5vcGVuTW9kYWwoKTtcclxuICB9XHJcblxyXG4gIGxvZ291dCgpIHtcclxuICAgIHRoaXMubm90aWZpY2F0aW9uU2VydmljZS5zdG9wQ29ubmVjdGlvbigpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oJ3Rva2VuJyk7XHJcbiAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbSgndXNlcicpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oJ3JvbGUnKTtcclxuICAgIHRoaXMucm91dGVyLm5hdmlnYXRlKFsnL2xvZ2luJ10pO1xyXG4gIH1cclxufVxyXG4iLCI8bmF2IGNsYXNzPVwiYmctW3ZhcigtLWJnLXByaW1hcnkpXSBweS0zIGJvcmRlci1iIGJvcmRlci1bdmFyKC0tYm9yZGVyLWNvbG9yKV0gc2hhZG93LVswXzJweF8xMHB4X3ZhcigtLXNoYWRvdy1tZCldIHN0aWNreSB6LTUwIHRvcC0wIGJhY2tkcm9wLWJsdXItc20gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwXCIgc3R5bGU9XCJiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iZy1vdmVybGF5KTtcIj5cclxuICA8ZGl2IGNsYXNzPVwiY29udGFpbmVyIGZsZXgganVzdGlmeS1iZXR3ZWVuIGl0ZW1zLWNlbnRlciBweC0zIG14LWF1dG9cIj5cclxuICAgIDxidXR0b24gY2xhc3M9XCJsZzpoaWRkZW4gdGV4dC14bCB0ZXh0LVt2YXIoLS1wcmltYXJ5KV0gaG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gY3Vyc29yLXBvaW50ZXIgdHJhbnNpdGlvbi1jb2xvcnMgZHVyYXRpb24tMjAwXCIgKGNsaWNrKT1cIm9wZW5Ub2dnbGUoKVwiPlxyXG5cclxuICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1iYXJzXCI+PC9pPlxyXG4gICAgPC9idXR0b24+XHJcblxyXG4gICAgPGEgY2xhc3M9XCJmbGV4IGl0ZW1zLWNlbnRlclwiIGhyZWY9XCIjXCIgcm91dGVyTGluaz1cIi9cIj5cclxuICAgICAgPGltZyBbc3JjXT1cImxvZ29QYXRoKClcIiBhbHQ9XCJDYXJlWm9uZSBMb2dvXCIgY2xhc3M9XCJoLTEyIHctYXV0byB0cmFuc2l0aW9uLW9wYWNpdHkgZHVyYXRpb24tMzAwXCIgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiIC8+XHJcbiAgICA8L2E+XHJcblxyXG4gICAgPGRpdiBbY2xhc3Mub3Blbl09XCJpc09wZW5NZW51KClcIiBjbGFzcz1cInNpZGUtbWVudVwiPlxyXG4gICAgICA8YnV0dG9uIChjbGljayk9XCJvcGVuVG9nZ2xlKClcIiBjbGFzcz1cImxnOmhpZGRlbiBjbG9zZS1tZW51LWJ0biBjdXJzb3ItcG9pbnRlciB0ZXh0LXhsIGhvdmVyOm9wYWNpdHktNzBcIj48aVxyXG4gICAgICAgICAgY2xhc3M9XCJmYS1zb2xpZCBmYS14bWFya1wiPjwvaT48L2J1dHRvbj5cclxuICAgICAgPHVsIGNsYXNzPVwibGc6ZmxleCBsZzpnYXAtMyBtdC01IGxnOm10LTBcIj5cclxuICAgICAgICA8bGk+XHJcbiAgICAgICAgICA8YSBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtcHJpbWFyeSldIHB5LTIgcHgtMyBpbmxpbmUtYmxvY2sgY3Vyc29yLXBvaW50ZXIgaG92ZXI6YmctW3ZhcigtLWJnLXNlY29uZGFyeSldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHctZnVsbCBtYXgtdy01MiByb3VuZGVkLWxnIGxnOmhvdmVyOmJnLXRyYW5zcGFyZW50IGxnOmhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBmb250LW1lZGl1bVwiXHJcbiAgICAgICAgICAgIHJvdXRlckxpbms9XCIvXCIgXHJcbiAgICAgICAgICAgIChjbGljayk9XCJvcGVuVG9nZ2xlKClcIlxyXG4gICAgICAgICAgICBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCI+SG9tZTwvYT5cclxuICAgICAgICA8L2xpPlxyXG4gICAgICAgIDxsaT5cclxuICAgICAgICAgIDxhIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXSBweS0yIHB4LTMgaW5saW5lLWJsb2NrIGN1cnNvci1wb2ludGVyIGhvdmVyOmJnLVt2YXIoLS1iZy1zZWNvbmRhcnkpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB3LWZ1bGwgbWF4LXctNTIgcm91bmRlZC1sZyBsZzpob3ZlcjpiZy10cmFuc3BhcmVudCBsZzpob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDBcIlxyXG4gICAgICAgICAgICAoY2xpY2spPVwic2V0RHJvcGRvd25NZW51KCdjYXQnKVwiIHJvbGU9XCJidXR0b25cIiBzdHlsZT1cInRyYW5zaXRpb24tdGltaW5nLWZ1bmN0aW9uOiB2YXIoLS1lYXNlLXNtb290aCk7XCI+XHJcbiAgICAgICAgICAgIENhdGVnb3JpZXNcclxuICAgICAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1jYXJldC1kb3duXCI+PC9pPlxyXG4gICAgICAgICAgPC9hPlxyXG4gICAgICAgICAgQGlmKGFjdGl2ZURyb3Bkb3duTWVudSgpID09ICdjYXQnKSB7XHJcbiAgICAgICAgICA8dWwgY2xhc3M9XCJsZzphYnNvbHV0ZSBwLTMgbGc6YmctW3ZhcigtLWJnLWNhcmQpXSBsZzpib3JkZXItMiBsZzpib3JkZXItW3ZhcigtLWJvcmRlci1jb2xvcildIGxnOnJvdW5kZWQteGwgei01MCBzaGFkb3cteGxcIiBzdHlsZT1cImJveC1zaGFkb3c6IDAgMTBweCAyNXB4IHZhcigtLXNoYWRvdy1sZyk7XCI+XHJcbiAgICAgICAgICAgIEBmb3IgKGl0ZW0gb2YgY2F0ZWdvcmllcygpOyB0cmFjayAkaW5kZXgpIHtcclxuICAgICAgICAgICAgPGxpPjxhXHJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV0gcHktMiBweC0zIGlubGluZS1ibG9jayBsZzpob3ZlcjpiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gbGc6aG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdy1mdWxsIGhvdmVyOmJnLVt2YXIoLS1iZy1zZWNvbmRhcnkpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSBtYXgtdy01MiByb3VuZGVkLWxnIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMFwiXHJcbiAgICAgICAgICAgICAgICBbcm91dGVyTGlua109XCJbJy9jYXRlZ29yeScsIGl0ZW0uaWRdXCIgXHJcbiAgICAgICAgICAgICAgICAoY2xpY2spPVwib3BlblRvZ2dsZSgpXCJcclxuICAgICAgICAgICAgICAgIHN0eWxlPVwidHJhbnNpdGlvbi10aW1pbmctZnVuY3Rpb246IHZhcigtLWVhc2Utc21vb3RoKTtcIj57e2l0ZW0ubmFtZX19PC9hPlxyXG4gICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgPC91bD5cclxuICAgICAgICAgIH1cclxuICAgICAgICA8L2xpPlxyXG5cclxuICAgICAgICA8bGk+XHJcbiAgICAgICAgICA8YSBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV0gcHktMiBweC0zIGlubGluZS1ibG9jayBjdXJzb3ItcG9pbnRlciBob3ZlcjpiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gaG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdy1mdWxsIG1heC13LTUyIHJvdW5kZWQtbGcgbGc6aG92ZXI6YmctdHJhbnNwYXJlbnQgbGc6aG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwXCJcclxuICAgICAgICAgICAgW3JvdXRlckxpbmtdPVwiWycvYWJvdXQnXVwiIFxyXG4gICAgICAgICAgICAoY2xpY2spPVwib3BlblRvZ2dsZSgpXCJcclxuICAgICAgICAgICAgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPkFib3V0PC9hPlxyXG4gICAgICAgIDwvbGk+XHJcbiAgICAgICAgPGxpPlxyXG4gICAgICAgICAgPGEgY2xhc3M9XCJ0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIHB5LTIgcHgtMyBpbmxpbmUtYmxvY2sgY3Vyc29yLXBvaW50ZXIgaG92ZXI6YmctW3ZhcigtLWJnLXNlY29uZGFyeSldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHctZnVsbCBtYXgtdy01MiByb3VuZGVkLWxnIGxnOmhvdmVyOmJnLXRyYW5zcGFyZW50IGxnOmhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMFwiXHJcbiAgICAgICAgICAgIFtyb3V0ZXJMaW5rXT1cIlsnL2NvbnRhY3QnXVwiIFxyXG4gICAgICAgICAgICAoY2xpY2spPVwib3BlblRvZ2dsZSgpXCJcclxuICAgICAgICAgICAgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPkNvbnRhY3QgVXM8L2E+XHJcbiAgICAgICAgPC9saT5cclxuICAgICAgICA8bGk+XHJcbiAgICAgICAgICA8YSBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV0gcHktMiBweC0zIGlubGluZS1ibG9jayBjdXJzb3ItcG9pbnRlciBob3ZlcjpiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gaG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdy1mdWxsIG1heC13LTUyIHJvdW5kZWQtbGcgbGc6aG92ZXI6YmctdHJhbnNwYXJlbnQgbGc6aG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwXCJcclxuICAgICAgICAgICAgW3JvdXRlckxpbmtdPVwiWycvcmVjb21tZW5kYXRpb24nXVwiIFxyXG4gICAgICAgICAgICAoY2xpY2spPVwib3BlblRvZ2dsZSgpXCJcclxuICAgICAgICAgICAgc3R5bGU9XCJ0cmFuc2l0aW9uLXRpbWluZy1mdW5jdGlvbjogdmFyKC0tZWFzZS1zbW9vdGgpO1wiPkdldCBSZWNvbW1lbmRhdGlvbnM8L2E+XHJcbiAgICAgICAgPC9saT5cclxuICAgICAgPC91bD5cclxuICAgICAgPGRpdiBjbGFzcz1cInctZnVsbCBmbGV4IGZsZXgtcm93IGp1c3RpZnktc3RhcnQgaXRlbXMtY2VudGVyIGdhcC0xIGxnOmhpZGRlbiBhYnNvbHV0ZSBib3R0b20tNSBwbC0zIHByLTUgbGVmdC0wIHRleHQtbGdcIj5cclxuICAgICAgICA8YnV0dG9uIFxyXG4gICAgICAgICAgKGNsaWNrKT1cInRvZ2dsZVRoZW1lKClcIiBcclxuICAgICAgICAgIGNsYXNzPVwiZmxleC1zaHJpbmstMCBweC0zIHB5LTIgY3Vyc29yLXBvaW50ZXIgdGV4dC1bdmFyKC0tbmV1dHJhbCldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCByb3VuZGVkLWxnIGhvdmVyOmJnLXdoaXRlLzEwXCJcclxuICAgICAgICAgIFthdHRyLmFyaWEtbGFiZWxdPVwidGhlbWVTZXJ2aWNlLmlzRGFya01vZGUoKSA/ICdTd2l0Y2ggdG8gbGlnaHQgbW9kZScgOiAnU3dpdGNoIHRvIGRhcmsgbW9kZSdcIj5cclxuICAgICAgICAgIDxpIGNsYXNzPVwiZmEtc29saWRcIiBbbmdDbGFzc109XCJ0aGVtZVNlcnZpY2UuaXNEYXJrTW9kZSgpID8gJ2ZhLXN1bicgOiAnZmEtbW9vbidcIj48L2k+XHJcbiAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgPGEgXHJcbiAgICAgICAgICBjbGFzcz1cImZsZXgtc2hyaW5rLTAgcHgtMyBweS0yIGN1cnNvci1wb2ludGVyIHRleHQtW3ZhcigtLW5ldXRyYWwpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgaG92ZXI6c2NhbGUtMTEwXCIgXHJcbiAgICAgICAgICAoY2xpY2spPVwib3BlblNlYXJjaCgpXCJcclxuICAgICAgICAgIHRpdGxlPVwiU2VhcmNoXCI+XHJcbiAgICAgICAgICA8aSBjbGFzcz1cImZhLXNvbGlkIGZhLW1hZ25pZnlpbmctZ2xhc3NcIj48L2k+XHJcbiAgICAgICAgPC9hPlxyXG4gICAgICAgIDxhIFxyXG4gICAgICAgICAgY2xhc3M9XCJmbGV4LXNocmluay0wIHB4LTMgcHktMiBjdXJzb3ItcG9pbnRlciByZWxhdGl2ZSB0ZXh0LVt2YXIoLS1uZXV0cmFsKV0gaG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGhvdmVyOnNjYWxlLTExMFwiIFxyXG4gICAgICAgICAgW3JvdXRlckxpbmtdPVwiWycvY2FydCddXCJcclxuICAgICAgICAgIChjbGljayk9XCJvcGVuVG9nZ2xlKClcIlxyXG4gICAgICAgICAgdGl0bGU9XCJDYXJ0XCI+XHJcbiAgICAgICAgICA8aSBjbGFzcz1cImZhLXNvbGlkIGZhLWNhcnQtc2hvcHBpbmdcIj5cclxuICAgICAgICAgICAgQGlmKGNhcnRzZXJ2LmNhcnRjb3VudCgpICE9IDApe1xyXG4gICAgICAgICAgICA8c3BhblxyXG4gICAgICAgICAgICAgIGNsYXNzPVwiYWJzb2x1dGUgLXRvcC0yIC1yaWdodC0yIGJnLVt2YXIoLS1hY2NlbnQpXSB0ZXh0LXdoaXRlIHRleHQteHMgdy01IGgtNSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciByb3VuZGVkLWZ1bGwgZm9udC1ib2xkIHNoYWRvdy1tZCBhbmltYXRlLXB1bHNlXCI+XHJcbiAgICAgICAgICAgICAge3tjYXJ0c2Vydi5jYXJ0Y291bnQoKX19XHJcbiAgICAgICAgICAgIDwvc3Bhbj59XHJcbiAgICAgICAgICA8L2k+XHJcbiAgICAgICAgPC9hPlxyXG4gICAgICAgIDxhIFxyXG4gICAgICAgICAgY2xhc3M9XCJmbGV4LXNocmluay0wIHB4LTMgcHktMiBjdXJzb3ItcG9pbnRlciByZWxhdGl2ZSB0ZXh0LVt2YXIoLS1uZXV0cmFsKV0gaG92ZXI6dGV4dC1bdmFyKC0tYWNjZW50KV0gdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGhvdmVyOnNjYWxlLTExMFwiIFxyXG4gICAgICAgICAgW3JvdXRlckxpbmtdPVwiWycvZmF2b3JpdGUnXVwiXHJcbiAgICAgICAgICAoY2xpY2spPVwib3BlblRvZ2dsZSgpXCJcclxuICAgICAgICAgIHRpdGxlPVwiRmF2b3JpdGVzXCI+XHJcbiAgICAgICAgICA8aSBjbGFzcz1cImZhLXNvbGlkIGZhLWhlYXJ0XCI+PC9pPlxyXG4gICAgICAgICAgQGlmKGZhdnNlcnYuZmF2Q291bnQoKSAhPSAwKXtcclxuICAgICAgICAgIDxzcGFuXHJcbiAgICAgICAgICAgIGNsYXNzPVwiYWJzb2x1dGUgLXRvcC0yIC1yaWdodC0yIGJnLVt2YXIoLS1hY2NlbnQpXSB0ZXh0LXdoaXRlIHRleHQtWzEwcHhdIHctNSBoLTUgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcm91bmRlZC1mdWxsIGZvbnQtYm9sZCBzaGFkb3ctbWQgYW5pbWF0ZS1wdWxzZVwiPlxyXG4gICAgICAgICAgICB7e2ZhdnNlcnYuZmF2Q291bnQoKX19XHJcbiAgICAgICAgICA8L3NwYW4+fVxyXG4gICAgICAgIDwvYT5cclxuICAgICAgICA8YSBcclxuICAgICAgICAgIGNsYXNzPVwiZmxleC1zaHJpbmstMCBweC0yIHB5LTIgY3Vyc29yLXBvaW50ZXIgdGV4dC1bdmFyKC0tbmV1dHJhbCldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBob3ZlcjpzY2FsZS0xMTBcIiBcclxuICAgICAgICAgIFtyb3V0ZXJMaW5rXT1cIlsnL3Byb2ZpbGUnXVwiXHJcbiAgICAgICAgICAoY2xpY2spPVwib3BlblRvZ2dsZSgpXCJcclxuICAgICAgICAgIHRpdGxlPVwiUHJvZmlsZVwiPlxyXG4gICAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS11c2VyXCI+PC9pPlxyXG4gICAgICAgIDwvYT4gXHJcbiAgICAgICAgPGJ1dHRvbiBcclxuICAgICAgICAgIChjbGljayk9XCJsb2dvdXQoKVwiXHJcbiAgICAgICAgICBjbGFzcz1cImZsZXgtc2hyaW5rLTAgcHgtMiBweS0yIGN1cnNvci1wb2ludGVyIHRleHQtcmVkLTUwMCBob3Zlcjp0ZXh0LXJlZC02MDAgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwIGhvdmVyOnNjYWxlLTExMFwiIFxyXG4gICAgICAgICAgdGl0bGU9XCJMb2dvdXRcIj5cclxuICAgICAgICAgIDxpIGNsYXNzPVwiZmEtc29saWQgZmEtcmlnaHQtZnJvbS1icmFja2V0XCI+PC9pPlxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICA8L2Rpdj5cclxuICAgIDwvZGl2PlxyXG5cclxuICAgIDxkaXYgY2xhc3M9XCJoaWRkZW4gbGc6ZmxleCBnYXAtMiBpdGVtcy1jZW50ZXJcIj5cclxuICAgICAgPGJ1dHRvbiBcclxuICAgICAgICAoY2xpY2spPVwidG9nZ2xlVGhlbWUoKVwiIFxyXG4gICAgICAgIGNsYXNzPVwicHgtMyBweS0yIGN1cnNvci1wb2ludGVyIHRleHQtW3ZhcigtLW5ldXRyYWwpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgcm91bmRlZC1sZyBob3ZlcjpiZy1bdmFyKC0tYmctc2Vjb25kYXJ5KV0gcmVsYXRpdmUgZ3JvdXBcIlxyXG4gICAgICAgIFthdHRyLmFyaWEtbGFiZWxdPVwidGhlbWVTZXJ2aWNlLmlzRGFya01vZGUoKSA/ICdTd2l0Y2ggdG8gbGlnaHQgbW9kZScgOiAnU3dpdGNoIHRvIGRhcmsgbW9kZSdcIj5cclxuICAgICAgICA8aSBjbGFzcz1cImZhLXNvbGlkXCIgW25nQ2xhc3NdPVwidGhlbWVTZXJ2aWNlLmlzRGFya01vZGUoKSA/ICdmYS1zdW4nIDogJ2ZhLW1vb24nXCI+PC9pPlxyXG4gICAgICAgIDxzcGFuIGNsYXNzPVwiYWJzb2x1dGUgLWJvdHRvbS04IGxlZnQtMS8yIHRyYW5zZm9ybSAtdHJhbnNsYXRlLXgtMS8yIGJnLVt2YXIoLS1wcmltYXJ5KV0gdGV4dC13aGl0ZSB0ZXh0LXhzIHB4LTIgcHktMSByb3VuZGVkIG9wYWNpdHktMCBncm91cC1ob3ZlcjpvcGFjaXR5LTEwMCB0cmFuc2l0aW9uLW9wYWNpdHkgZHVyYXRpb24tMzAwIHdoaXRlc3BhY2Utbm93cmFwXCI+XHJcbiAgICAgICAgICB7eyB0aGVtZVNlcnZpY2UuaXNEYXJrTW9kZSgpID8gJ0xpZ2h0IE1vZGUnIDogJ0RhcmsgTW9kZScgfX1cclxuICAgICAgICA8L3NwYW4+XHJcbiAgICAgIDwvYnV0dG9uPlxyXG4gICAgICA8YSBjbGFzcz1cInB4LTIgY3Vyc29yLXBvaW50ZXIgdGV4dC1bdmFyKC0tbmV1dHJhbCldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBob3ZlcjpzY2FsZS0xMTBcIiB0aXRsZT1cIlNlYXJjaFwiIChjbGljayk9XCJvcGVuU2VhcmNoKClcIj48aSBjbGFzcz1cImZhLXNvbGlkIGZhLW1hZ25pZnlpbmctZ2xhc3NcIj48L2k+PC9hPlxyXG4gICAgICA8YSBjbGFzcz1cInB4LTIgY3Vyc29yLXBvaW50ZXIgcmVsYXRpdmUgdGV4dC1bdmFyKC0tbmV1dHJhbCldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBob3ZlcjpzY2FsZS0xMTBcIiBbcm91dGVyTGlua109XCJbJy9jYXJ0J11cIiB0aXRsZT1cIkNhcnRcIj48aSBjbGFzcz1cImZhLXNvbGlkIGZhLWNhcnQtc2hvcHBpbmdcIj5cclxuICAgICAgICAgIEBpZihjYXJ0c2Vydi5jYXJ0Y291bnQoKSAhPSAwKXtcclxuICAgICAgICAgIDxzcGFuXHJcbiAgICAgICAgICAgIGNsYXNzPVwiYWJzb2x1dGUgLXRvcC0yIC1yaWdodC0yICBiZy1bdmFyKC0tYWNjZW50KV0gdGV4dC13aGl0ZSB0ZXh0LVsxMHB4XSB3LTUgaC01IGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtZnVsbCBmb250LWJvbGQgc2hhZG93LW1kIGFuaW1hdGUtcHVsc2VcIj5cclxuICAgICAgICAgICAge3tjYXJ0c2Vydi5jYXJ0Y291bnQoKX19XHJcbiAgICAgICAgICA8L3NwYW4+fVxyXG4gICAgICAgIDwvaT5cclxuICAgICAgPC9hPlxyXG4gICAgICA8YSBjbGFzcz1cInB4LTIgY3Vyc29yLXBvaW50ZXIgcmVsYXRpdmUgdGV4dC1bdmFyKC0tbmV1dHJhbCldIGhvdmVyOnRleHQtW3ZhcigtLWFjY2VudCldIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBob3ZlcjpzY2FsZS0xMTBcIiBbcm91dGVyTGlua109XCJbJy9mYXZvcml0ZSddXCIgdGl0bGU9XCJGYXZvcml0ZXNcIj4gPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS1oZWFydFwiPjwvaT5cclxuICAgICAgICBAaWYoZmF2c2Vydi5mYXZDb3VudCgpICE9IDApezxzcGFuXHJcbiAgICAgICAgICAgIGNsYXNzPVwiYWJzb2x1dGUgLXRvcC0yIC1yaWdodC0yICBiZy1bdmFyKC0tYWNjZW50KV0gdGV4dC13aGl0ZSB0ZXh0LVsxMHB4XSB3LTUgaC01IGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHJvdW5kZWQtZnVsbCBmb250LWJvbGQgc2hhZG93LW1kIGFuaW1hdGUtcHVsc2VcIj5cclxuICAgICAgICAgICAgICB7e2ZhdnNlcnYuZmF2Q291bnQoKX19XHJcbiAgICAgICAgICAgIDwvc3Bhbj59IDwvYT5cclxuICAgICAgPGEgY2xhc3M9XCJweC0yIGN1cnNvci1wb2ludGVyIHRleHQtW3ZhcigtLW5ldXRyYWwpXSBob3Zlcjp0ZXh0LVt2YXIoLS1hY2NlbnQpXSB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgaG92ZXI6c2NhbGUtMTEwXCIgW3JvdXRlckxpbmtdPVwiWycvcHJvZmlsZSddXCIgdGl0bGU9XCJQcm9maWxlXCI+XHJcbiAgICAgICAgPGkgY2xhc3M9XCJmYS1zb2xpZCBmYS11c2VyXCI+PC9pPlxyXG4gICAgICA8L2E+XHJcbiAgICAgIDxidXR0b24gXHJcbiAgICAgICAgKGNsaWNrKT1cImxvZ291dCgpXCJcclxuICAgICAgICBjbGFzcz1cInB4LTIgY3Vyc29yLXBvaW50ZXIgdGV4dC1yZWQtNTAwIGhvdmVyOnRleHQtcmVkLTYwMCB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgaG92ZXI6c2NhbGUtMTEwIHJlbGF0aXZlIGdyb3VwXCIgXHJcbiAgICAgICAgdGl0bGU9XCJMb2dvdXRcIj5cclxuICAgICAgICA8aSBjbGFzcz1cImZhLXNvbGlkIGZhLXJpZ2h0LWZyb20tYnJhY2tldFwiPjwvaT5cclxuICAgICAgICA8c3BhbiBjbGFzcz1cImFic29sdXRlIC1ib3R0b20tOCBsZWZ0LTEvMiB0cmFuc2Zvcm0gLXRyYW5zbGF0ZS14LTEvMiBiZy1yZWQtNTAwIHRleHQtd2hpdGUgdGV4dC14cyBweC0yIHB5LTEgcm91bmRlZCBvcGFjaXR5LTAgZ3JvdXAtaG92ZXI6b3BhY2l0eS0xMDAgdHJhbnNpdGlvbi1vcGFjaXR5IGR1cmF0aW9uLTMwMCB3aGl0ZXNwYWNlLW5vd3JhcFwiPlxyXG4gICAgICAgICAgTG9nb3V0XHJcbiAgICAgICAgPC9zcGFuPlxyXG4gICAgICA8L2J1dHRvbj5cclxuICAgIDwvZGl2PlxyXG4gIDwvZGl2PlxyXG4gIDxhcHAtc2VhcmNoLW1vZGFsIC8+XHJcbjwvbmF2PlxyXG4iLCJpbXBvcnQgeyBJbmplY3RhYmxlLCBzaWduYWwsIGVmZmVjdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5cclxuQEluamVjdGFibGUoe1xyXG4gIHByb3ZpZGVkSW46ICdyb290JyxcclxufSlcclxuZXhwb3J0IGNsYXNzIFRoZW1lU2VydmljZSB7XHJcbiAgcHJpdmF0ZSByZWFkb25seSBUSEVNRV9LRVkgPSAnY2FyZXpvbmUtdGhlbWUnO1xyXG4gIGlzRGFya01vZGUgPSBzaWduYWw8Ym9vbGVhbj4odGhpcy5nZXRJbml0aWFsVGhlbWUoKSk7XHJcblxyXG4gIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgLy8gQXBwbHkgdGhlbWUgb24gaW5pdGlhbGl6YXRpb25cclxuICAgIHRoaXMuYXBwbHlUaGVtZSh0aGlzLmlzRGFya01vZGUoKSk7XHJcbiAgICBcclxuICAgIC8vIFdhdGNoIGZvciB0aGVtZSBjaGFuZ2VzIGFuZCBhcHBseSB0aGVtXHJcbiAgICBlZmZlY3QoKCkgPT4ge1xyXG4gICAgICB0aGlzLmFwcGx5VGhlbWUodGhpcy5pc0RhcmtNb2RlKCkpO1xyXG4gICAgICB0aGlzLnNhdmVUaGVtZSh0aGlzLmlzRGFya01vZGUoKSk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgZ2V0SW5pdGlhbFRoZW1lKCk6IGJvb2xlYW4ge1xyXG4gICAgLy8gQ2hlY2sgbG9jYWxTdG9yYWdlIGZpcnN0XHJcbiAgICBjb25zdCBzYXZlZFRoZW1lID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5USEVNRV9LRVkpO1xyXG4gICAgaWYgKHNhdmVkVGhlbWUgIT09IG51bGwpIHtcclxuICAgICAgcmV0dXJuIHNhdmVkVGhlbWUgPT09ICdkYXJrJztcclxuICAgIH1cclxuICAgIFxyXG4gICAgLy8gQ2hlY2sgc3lzdGVtIHByZWZlcmVuY2VcclxuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB3aW5kb3cubWF0Y2hNZWRpYSkge1xyXG4gICAgICByZXR1cm4gd2luZG93Lm1hdGNoTWVkaWEoJyhwcmVmZXJzLWNvbG9yLXNjaGVtZTogZGFyayknKS5tYXRjaGVzO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICByZXR1cm4gZmFsc2U7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHNhdmVUaGVtZShpc0Rhcms6IGJvb2xlYW4pOiB2b2lkIHtcclxuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKHRoaXMuVEhFTUVfS0VZLCBpc0RhcmsgPyAnZGFyaycgOiAnbGlnaHQnKTtcclxuICB9XHJcblxyXG4gIHRvZ2dsZVRoZW1lKCk6IHZvaWQge1xyXG4gICAgdGhpcy5pc0RhcmtNb2RlLnNldCghdGhpcy5pc0RhcmtNb2RlKCkpO1xyXG4gIH1cclxuXHJcbiAgc2V0VGhlbWUoaXNEYXJrOiBib29sZWFuKTogdm9pZCB7XHJcbiAgICB0aGlzLmlzRGFya01vZGUuc2V0KGlzRGFyayk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGFwcGx5VGhlbWUoaXNEYXJrOiBib29sZWFuKTogdm9pZCB7XHJcbiAgICBpZiAodHlwZW9mIGRvY3VtZW50ICE9PSAndW5kZWZpbmVkJykge1xyXG4gICAgICBjb25zdCBodG1sID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xyXG4gICAgICBpZiAoaXNEYXJrKSB7XHJcbiAgICAgICAgaHRtbC5jbGFzc0xpc3QuYWRkKCdkYXJrJyk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgaHRtbC5jbGFzc0xpc3QucmVtb3ZlKCdkYXJrJyk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbiIsImltcG9ydCB7IENvbXBvbmVudCwgaW5qZWN0LCBzaWduYWwsIGVmZmVjdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBDb21tb25Nb2R1bGUsIEN1cnJlbmN5UGlwZSB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XHJcbmltcG9ydCB7IEZvcm1zTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvZm9ybXMnO1xyXG5pbXBvcnQgeyBSb3V0ZXIsIFJvdXRlckxpbmsgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xyXG5pbXBvcnQgeyBQcm9kdWN0U2VydiB9IGZyb20gJy4uLy4uL3NlcnZpY2VzL3Byb2R1Y3Qtc2Vydic7XHJcbmltcG9ydCB7IHByb2R1Y3QgfSBmcm9tICcuLi8uLi90eXBlcy9wcm9kdWN0JztcclxuaW1wb3J0IHsgZGVib3VuY2VUaW1lLCBkaXN0aW5jdFVudGlsQ2hhbmdlZCwgU3ViamVjdCwgc3dpdGNoTWFwLCBvZiB9IGZyb20gJ3J4anMnO1xyXG5cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdhcHAtc2VhcmNoLW1vZGFsJyxcclxuICBzdGFuZGFsb25lOiB0cnVlLFxyXG4gIGltcG9ydHM6IFtDb21tb25Nb2R1bGUsIEZvcm1zTW9kdWxlLCBSb3V0ZXJMaW5rLCBDdXJyZW5jeVBpcGVdLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9zZWFyY2gtbW9kYWwuaHRtbCcsXHJcbiAgc3R5bGVVcmw6ICcuL3NlYXJjaC1tb2RhbC5jc3MnXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBTZWFyY2hNb2RhbCB7XHJcbiAgcHJpdmF0ZSBwcm9kdWN0U2VydiA9IGluamVjdChQcm9kdWN0U2Vydik7XHJcbiAgcHJpdmF0ZSByb3V0ZXIgPSBpbmplY3QoUm91dGVyKTtcclxuICBcclxuICBpc09wZW4gPSBzaWduYWwoZmFsc2UpO1xyXG4gIHNlYXJjaFRlcm0gPSBzaWduYWwoJycpO1xyXG4gIHNlYXJjaFJlc3VsdHMgPSBzaWduYWw8cHJvZHVjdFtdPihbXSk7XHJcbiAgaXNMb2FkaW5nID0gc2lnbmFsKGZhbHNlKTtcclxuICBoYXNTZWFyY2hlZCA9IHNpZ25hbChmYWxzZSk7XHJcbiAgXHJcbiAgcHJpdmF0ZSBzZWFyY2hTdWJqZWN0ID0gbmV3IFN1YmplY3Q8c3RyaW5nPigpO1xyXG5cclxuICBjb25zdHJ1Y3RvcigpIHtcclxuICAgIC8vIERlYm91bmNlIHNlYXJjaCBpbnB1dFxyXG4gICAgdGhpcy5zZWFyY2hTdWJqZWN0LnBpcGUoXHJcbiAgICAgIGRlYm91bmNlVGltZSgzMDApLFxyXG4gICAgICBkaXN0aW5jdFVudGlsQ2hhbmdlZCgpLFxyXG4gICAgICBzd2l0Y2hNYXAodGVybSA9PiB7XHJcbiAgICAgICAgaWYgKCF0ZXJtIHx8IHRlcm0udHJpbSgpLmxlbmd0aCA8IDIpIHtcclxuICAgICAgICAgIHRoaXMuc2VhcmNoUmVzdWx0cy5zZXQoW10pO1xyXG4gICAgICAgICAgdGhpcy5oYXNTZWFyY2hlZC5zZXQoZmFsc2UpO1xyXG4gICAgICAgICAgcmV0dXJuIG9mKFtdKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5pc0xvYWRpbmcuc2V0KHRydWUpO1xyXG4gICAgICAgIHRoaXMuaGFzU2VhcmNoZWQuc2V0KHRydWUpO1xyXG4gICAgICAgIHJldHVybiB0aGlzLnByb2R1Y3RTZXJ2LnNlYXJjaFByb2R1Y3RzKHRlcm0pO1xyXG4gICAgICB9KVxyXG4gICAgKS5zdWJzY3JpYmUoe1xyXG4gICAgICBuZXh0OiAocmVzdWx0cykgPT4ge1xyXG4gICAgICAgIHRoaXMuc2VhcmNoUmVzdWx0cy5zZXQocmVzdWx0cyk7XHJcbiAgICAgICAgdGhpcy5pc0xvYWRpbmcuc2V0KGZhbHNlKTtcclxuICAgICAgfSxcclxuICAgICAgZXJyb3I6IChlcnJvcikgPT4ge1xyXG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ1NlYXJjaCBlcnJvcjonLCBlcnJvcik7XHJcbiAgICAgICAgdGhpcy5zZWFyY2hSZXN1bHRzLnNldChbXSk7XHJcbiAgICAgICAgdGhpcy5pc0xvYWRpbmcuc2V0KGZhbHNlKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBvcGVuTW9kYWwoKSB7XHJcbiAgICB0aGlzLmlzT3Blbi5zZXQodHJ1ZSk7XHJcbiAgICAvLyBGb2N1cyBpbnB1dCBhZnRlciBtb2RhbCBvcGVuc1xyXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XHJcbiAgICAgIGNvbnN0IGlucHV0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnNlYXJjaC1pbnB1dCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XHJcbiAgICAgIGlmIChpbnB1dCkgaW5wdXQuZm9jdXMoKTtcclxuICAgIH0sIDEwMCk7XHJcbiAgfVxyXG5cclxuICBjbG9zZU1vZGFsKCkge1xyXG4gICAgdGhpcy5pc09wZW4uc2V0KGZhbHNlKTtcclxuICAgIHRoaXMuc2VhcmNoVGVybS5zZXQoJycpO1xyXG4gICAgdGhpcy5zZWFyY2hSZXN1bHRzLnNldChbXSk7XHJcbiAgICB0aGlzLmhhc1NlYXJjaGVkLnNldChmYWxzZSk7XHJcbiAgfVxyXG5cclxuICBvblNlYXJjaElucHV0KGV2ZW50OiBFdmVudCkge1xyXG4gICAgY29uc3QgdmFsdWUgPSAoZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlO1xyXG4gICAgdGhpcy5zZWFyY2hUZXJtLnNldCh2YWx1ZSk7XHJcbiAgICB0aGlzLnNlYXJjaFN1YmplY3QubmV4dCh2YWx1ZSk7XHJcbiAgfVxyXG5cclxuICBvblNlYXJjaFN1Ym1pdCgpIHtcclxuICAgIGNvbnN0IHRlcm0gPSB0aGlzLnNlYXJjaFRlcm0oKS50cmltKCk7XHJcbiAgICBpZiAodGVybS5sZW5ndGggPj0gMikge1xyXG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcclxuICAgICAgdGhpcy5yb3V0ZXIubmF2aWdhdGUoWycvcHJvZHVjdHMnXSwgeyBcclxuICAgICAgICBxdWVyeVBhcmFtczogeyBzZWFyY2g6IHRlcm0gfSBcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICB2aWV3UHJvZHVjdChwcm9kdWN0SWQ6IG51bWJlcikge1xyXG4gICAgdGhpcy5jbG9zZU1vZGFsKCk7XHJcbiAgICB0aGlzLnJvdXRlci5uYXZpZ2F0ZShbJy9wcm9kdWN0LWRldGFpbHMnLCBwcm9kdWN0SWRdKTtcclxuICB9XHJcblxyXG4gIHZpZXdBbGxSZXN1bHRzKCkge1xyXG4gICAgY29uc3QgdGVybSA9IHRoaXMuc2VhcmNoVGVybSgpLnRyaW0oKTtcclxuICAgIGlmICh0ZXJtLmxlbmd0aCA+PSAyKSB7XHJcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xyXG4gICAgICB0aGlzLnJvdXRlci5uYXZpZ2F0ZShbJy9wcm9kdWN0cyddLCB7IFxyXG4gICAgICAgIHF1ZXJ5UGFyYW1zOiB7IHNlYXJjaDogdGVybSB9IFxyXG4gICAgICB9KTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbiIsIkBpZiAoaXNPcGVuKCkpIHtcclxuICA8ZGl2IGNsYXNzPVwic2VhcmNoLW1vZGFsLW92ZXJsYXlcIiAoY2xpY2spPVwiY2xvc2VNb2RhbCgpXCI+XHJcbiAgICA8ZGl2IGNsYXNzPVwic2VhcmNoLW1vZGFsLWNvbnRhaW5lclwiIChjbGljayk9XCIkZXZlbnQuc3RvcFByb3BhZ2F0aW9uKClcIj5cclxuICAgICAgPCEtLSBIZWFkZXIgLS0+XHJcbiAgICAgIDxkaXYgY2xhc3M9XCJzZWFyY2gtbW9kYWwtaGVhZGVyXCI+XHJcbiAgICAgICAgPGgyIGNsYXNzPVwidGV4dC14bCBtZDp0ZXh0LTJ4bCBmb250LWJvbGQgdGV4dC1bdmFyKC0tdGV4dC1wcmltYXJ5KV1cIj5TZWFyY2ggUHJvZHVjdHM8L2gyPlxyXG4gICAgICAgIDxidXR0b24gXHJcbiAgICAgICAgICAoY2xpY2spPVwiY2xvc2VNb2RhbCgpXCIgXHJcbiAgICAgICAgICBjbGFzcz1cImNsb3NlLWJ0blwiXHJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiQ2xvc2Ugc2VhcmNoXCI+XHJcbiAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS10aW1lc1wiPjwvaT5cclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8IS0tIFNlYXJjaCBJbnB1dCAtLT5cclxuICAgICAgPGRpdiBjbGFzcz1cInNlYXJjaC1pbnB1dC1jb250YWluZXJcIj5cclxuICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS1zZWFyY2ggc2VhcmNoLWljb25cIj48L2k+XHJcbiAgICAgICAgPGlucHV0XHJcbiAgICAgICAgICB0eXBlPVwidGV4dFwiXHJcbiAgICAgICAgICBbdmFsdWVdPVwic2VhcmNoVGVybSgpXCJcclxuICAgICAgICAgIChpbnB1dCk9XCJvblNlYXJjaElucHV0KCRldmVudClcIlxyXG4gICAgICAgICAgKGtleXVwLmVudGVyKT1cIm9uU2VhcmNoU3VibWl0KClcIlxyXG4gICAgICAgICAgcGxhY2Vob2xkZXI9XCJTZWFyY2ggZm9yIHByb2R1Y3RzLi4uXCJcclxuICAgICAgICAgIGNsYXNzPVwic2VhcmNoLWlucHV0XCJcclxuICAgICAgICAgIGF1dG9jb21wbGV0ZT1cIm9mZlwiXHJcbiAgICAgICAgLz5cclxuICAgICAgICBAaWYgKHNlYXJjaFRlcm0oKS5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICA8YnV0dG9uIFxyXG4gICAgICAgICAgICAoY2xpY2spPVwic2VhcmNoVGVybS5zZXQoJycpOyBzZWFyY2hSZXN1bHRzLnNldChbXSk7IGhhc1NlYXJjaGVkLnNldChmYWxzZSk7XCIgXHJcbiAgICAgICAgICAgIGNsYXNzPVwiY2xlYXItc2VhcmNoLWJ0blwiXHJcbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJDbGVhciBzZWFyY2hcIj5cclxuICAgICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtdGltZXNcIj48L2k+XHJcbiAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICB9XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgPCEtLSBMb2FkaW5nIFN0YXRlIC0tPlxyXG4gICAgICBAaWYgKGlzTG9hZGluZygpKSB7XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cInNlYXJjaC1sb2FkaW5nXCI+XHJcbiAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS1zcGlubmVyIGZhLXNwaW4gdGV4dC1bdmFyKC0tYWNjZW50KV0gdGV4dC0yeGxcIj48L2k+XHJcbiAgICAgICAgICA8cCBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV0gbXQtMlwiPlNlYXJjaGluZy4uLjwvcD5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgfVxyXG5cclxuICAgICAgPCEtLSBTZWFyY2ggUmVzdWx0cyAtLT5cclxuICAgICAgQGlmICghaXNMb2FkaW5nKCkgJiYgaGFzU2VhcmNoZWQoKSAmJiBzZWFyY2hSZXN1bHRzKCkubGVuZ3RoID4gMCkge1xyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWFyY2gtcmVzdWx0c1wiPlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdHMtaGVhZGVyXCI+XHJcbiAgICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1zZWNvbmRhcnkpXVwiPlxyXG4gICAgICAgICAgICAgIEZvdW5kIHt7IHNlYXJjaFJlc3VsdHMoKS5sZW5ndGggfX0gcmVzdWx0KHMpXHJcbiAgICAgICAgICAgIDwvcD5cclxuICAgICAgICAgICAgPGJ1dHRvbiBcclxuICAgICAgICAgICAgICAoY2xpY2spPVwidmlld0FsbFJlc3VsdHMoKVwiIFxyXG4gICAgICAgICAgICAgIGNsYXNzPVwidmlldy1hbGwtYnRuXCI+XHJcbiAgICAgICAgICAgICAgVmlldyBBbGwgPGkgY2xhc3M9XCJmYXMgZmEtYXJyb3ctcmlnaHQgbWwtMVwiPjwvaT5cclxuICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIFxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdHMtbGlzdFwiPlxyXG4gICAgICAgICAgICBAZm9yIChwcm9kdWN0IG9mIHNlYXJjaFJlc3VsdHMoKTsgdHJhY2sgcHJvZHVjdC5pZCkge1xyXG4gICAgICAgICAgICAgIDxkaXYgXHJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInJlc3VsdC1pdGVtXCJcclxuICAgICAgICAgICAgICAgIChjbGljayk9XCJ2aWV3UHJvZHVjdChwcm9kdWN0LmlkKVwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdC1pbWFnZVwiPlxyXG4gICAgICAgICAgICAgICAgICA8aW1nIFxyXG4gICAgICAgICAgICAgICAgICAgIFtzcmNdPVwicHJvZHVjdC5pbWFnZVVybCB8fCAnL2Fzc2V0cy9wbGFjZWhvbGRlci5wbmcnXCIgXHJcbiAgICAgICAgICAgICAgICAgICAgW2FsdF09XCJwcm9kdWN0Lm5hbWVcIlxyXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicHJvZHVjdC1pbWFnZVwiXHJcbiAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtaW5mb1wiPlxyXG4gICAgICAgICAgICAgICAgICA8aDMgY2xhc3M9XCJyZXN1bHQtbmFtZVwiPnt7IHByb2R1Y3QubmFtZSB9fTwvaDM+XHJcbiAgICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwicmVzdWx0LWRlc2NyaXB0aW9uXCI+e3sgcHJvZHVjdC5kZXNjcmlwdGlvbiB8fCAnTm8gZGVzY3JpcHRpb24gYXZhaWxhYmxlJyB9fTwvcD5cclxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdC1wcmljZVwiPlxyXG4gICAgICAgICAgICAgICAgICAgIEBpZiAocHJvZHVjdC5kaXNjb3VudFByaWNlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByaWNlLWRpc2NvdW50ZWRcIj57eyBwcm9kdWN0LmRpc2NvdW50UHJpY2UgfCBjdXJyZW5jeTonRUdQJzonc3ltYm9sJyB9fTwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJpY2Utb3JpZ2luYWxcIj57eyBwcm9kdWN0LnByaWNlIHwgY3VycmVuY3k6J0VHUCc6J3N5bWJvbCcgfX08L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgfSBAZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByaWNlLWN1cnJlbnRcIj57eyBwcm9kdWN0LnByaWNlIHwgY3VycmVuY3k6J0VHUCc6J3N5bWJvbCcgfX08L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdC1hcnJvd1wiPlxyXG4gICAgICAgICAgICAgICAgICA8aSBjbGFzcz1cImZhcyBmYS1jaGV2cm9uLXJpZ2h0XCI+PC9pPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICB9XHJcblxyXG4gICAgICA8IS0tIE5vIFJlc3VsdHMgLS0+XHJcbiAgICAgIEBpZiAoIWlzTG9hZGluZygpICYmIGhhc1NlYXJjaGVkKCkgJiYgc2VhcmNoUmVzdWx0cygpLmxlbmd0aCA9PT0gMCAmJiBzZWFyY2hUZXJtKCkubGVuZ3RoID49IDIpIHtcclxuICAgICAgICA8ZGl2IGNsYXNzPVwibm8tcmVzdWx0c1wiPlxyXG4gICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtc2VhcmNoIHRleHQtW3ZhcigtLXRleHQtbXV0ZWQpXSB0ZXh0LTR4bCBtYi00XCI+PC9pPlxyXG4gICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LVt2YXIoLS10ZXh0LXNlY29uZGFyeSldIHRleHQtbGdcIj5ObyBwcm9kdWN0cyBmb3VuZDwvcD5cclxuICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1tdXRlZCldIHRleHQtc20gbXQtMlwiPlRyeSBzZWFyY2hpbmcgd2l0aCBkaWZmZXJlbnQga2V5d29yZHM8L3A+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIDwhLS0gSW5pdGlhbCBTdGF0ZSAtLT5cclxuICAgICAgQGlmICghaGFzU2VhcmNoZWQoKSAmJiBzZWFyY2hUZXJtKCkubGVuZ3RoIDwgMikge1xyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWFyY2gtaGludFwiPlxyXG4gICAgICAgICAgPGkgY2xhc3M9XCJmYXMgZmEtbGlnaHRidWxiIHRleHQtW3ZhcigtLWFjY2VudCldIHRleHQtM3hsIG1iLTRcIj48L2k+XHJcbiAgICAgICAgICA8cCBjbGFzcz1cInRleHQtW3ZhcigtLXRleHQtc2Vjb25kYXJ5KV1cIj5TdGFydCB0eXBpbmcgdG8gc2VhcmNoIGZvciBwcm9kdWN0czwvcD5cclxuICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1bdmFyKC0tdGV4dC1tdXRlZCldIHRleHQtc20gbXQtMlwiPkVudGVyIGF0IGxlYXN0IDIgY2hhcmFjdGVyczwvcD5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgfVxyXG4gICAgPC9kaXY+XHJcbiAgPC9kaXY+XHJcbn1cclxuXHJcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxTQUFTLDRCQUE0Qjs7O0FDQXJDLFNBRUUsb0NBQ0Esc0NBQ0s7QUFDUCxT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LFFBQUEsZ0JBQUEsU0FBQSxpQkFBQSxxQ0FBQSxpQ0FBQSxtQ0FBQSxxQkFBQSxjQUFBLEdBQUEsQ0FBQSxHQUFBLE9BQUEsZUFBQSxPQUFBLHNCQUFBLEdBQUEsQ0FBQSxHQUFBLE9BQUEsWUFBQSxPQUFBLHNCQUFBLEdBQUEsQ0FBQSxHQUFBLFdBQUEsR0FBQSxDQUFBLGNBQUEsVUFBQSxHQUFBLFNBQUEsaUJBQUEscUNBQUEsaUNBQUEsbUNBQUEscUJBQUEsZ0JBQUEsdUJBQUEsY0FBQSxHQUFBLENBQUEsR0FBQSxPQUFBLG9CQUFBLFdBQUEsUUFBQSxzQkFBQSxHQUFBLENBQUEsY0FBQSxZQUFBLEdBQUEsU0FBQSxpQkFBQSxxQ0FBQSxpQ0FBQSxtQ0FBQSxxQkFBQSxnQkFBQSx1QkFBQSxjQUFBLEdBQUEsQ0FBQSxHQUFBLGlCQUFBLHFDQUFBLE1BQUEsR0FBQSxDQUFBLEdBQUEsUUFBQSxPQUFBLEdBQUEsQ0FBQSxRQUFBLEtBQUEsU0FBQSxZQUFBLEdBQUEsUUFBQSxRQUFBLGVBQUEsaUNBQUEsNEJBQUEsY0FBQSxtQ0FBQSxnQkFBQSxRQUFBLGdCQUFBLGtCQUFBLGtCQUFBLGdCQUFBLG1CQUFBLGtCQUFBLFVBQUEsbUJBQUEsbUNBQUEsR0FBQSxDQUFBLEdBQUEsT0FBQSxpQkFBQSxTQUFBLEdBQUEsQ0FBQSxRQUFBLEtBQUEsU0FBQSxhQUFBLEdBQUEsUUFBQSxRQUFBLGVBQUEsaUNBQUEsNEJBQUEsY0FBQSxtQ0FBQSxnQkFBQSxRQUFBLGdCQUFBLGtCQUFBLGtCQUFBLGdCQUFBLG1CQUFBLGtCQUFBLFVBQUEsbUJBQUEsbUNBQUEsR0FBQSxDQUFBLEdBQUEsT0FBQSxnQkFBQSxTQUFBLEdBQUEsQ0FBQSxRQUFBLEtBQUEsU0FBQSxXQUFBLEdBQUEsUUFBQSxRQUFBLGVBQUEsaUNBQUEsNEJBQUEsY0FBQSxtQ0FBQSxnQkFBQSxRQUFBLGdCQUFBLGtCQUFBLGtCQUFBLGdCQUFBLG1CQUFBLGtCQUFBLFVBQUEsbUJBQUEsbUNBQUEsR0FBQSxDQUFBLEdBQUEsT0FBQSxjQUFBLFNBQUEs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QSxHQUFBLENBQUEsR0FBQSxPQUFBLGFBQUEsYUFBQSxHQUFBLENBQUEsUUFBQSxRQUFBLGVBQUEsMEJBQUEsZ0JBQUEsT0FBQSxHQUFBLGdCQUFBLEdBQUEsU0FBQSxlQUFBLE9BQUEsR0FBQSxDQUFBLGNBQUEsZ0JBQUEsR0FBQSxrQkFBQSxHQUFBLENBQUEsR0FBQSxnQkFBQSxHQUFBLENBQUEsR0FBQSxnQkFBQSxHQUFBLENBQUEsR0FBQSxZQUFBLEdBQUEsQ0FBQSxHQUFBLGFBQUEsR0FBQSxDQUFBLGNBQUEsZ0JBQUEsR0FBQSxvQkFBQSxHQUFBLE9BQUEsR0FBQSxDQUFBLEdBQUEsT0FBQSxjQUFBLFdBQUEsd0JBQUEsVUFBQSxHQUFBLENBQUEsR0FBQSxnQ0FBQSxNQUFBLEdBQUEsQ0FBQSxHQUFBLGdCQUFBLEdBQUEsQ0FBQSxHQUFBLDhCQUFBLEdBQUEsQ0FBQSxHQUFBLGdCQUFBLEdBQUEsT0FBQSxHQUFBLENBQUEsR0FBQSxPQUFBLGtCQUFBLE1BQUEsR0FBQSxDQUFBLEdBQUEsY0FBQSxHQUFBLENBQUEsR0FBQSxhQUFBLEdBQUEsQ0FBQSxHQUFBLGVBQUEsR0FBQSxPQUFBLEdBQUEsQ0FBQSxHQUFBLGNBQUEsR0FBQSxDQUFBLEdBQUEsaUJBQUEsR0FBQSxPQUFBLEtBQUEsR0FBQSxDQUFBLEdBQUEsYUFBQSxHQUFBLENBQUEsR0FBQSxhQUFBLEdBQUEsQ0FBQSxHQUFBLG9CQUFBLEdBQUEsQ0FBQSxHQUFBLGNBQUEsR0FBQSxDQUFBLEdBQUEsZUFBQSxHQUFBLENBQUEsR0FBQSxjQUFBLEdBQUEsQ0FBQSxHQUFBLE9BQUEsa0JBQUEsR0FBQSxDQUFBLEdBQUEsa0JBQUEsR0FBQSxDQUFBLEdBQUEsZ0JBQUEsR0FBQSxDQUFBLEdBQUEsT0FBQSxhQUFBLDRCQUFBLFlBQUEsTUFBQSxHQUFBLENBQUEsR0FBQSxnQ0FBQSxTQUFBLEdBQUEsQ0FBQSxHQUFBLDRCQUFBLFdBQUEsTUFBQSxHQUFBLENBQUEsR0FBQSxPQUFBLGdCQUFBLHdCQUFBLFlBQUEsTUFBQSxDQUFBLEdBQUEsVUFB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Ozs7OztnRUFBSCxLQUFHLEVBQUEsU0FBQSxDQUFBQyxJQUFBLEdBQUEsQ0FBQSxjQUFBLEtBQUEsUUFBQUQsV0FBQSxHQUFBLGFBQUEsRUFBQSxDQUFBO0VBQUE7QUFBQSxHQUFBLE9BQUEsY0FBQSxlQUFBLGNBQUEsWUFBQSxLQUFBLElBQUEsQ0FBQTtBQUFBLEdBQUEsT0FBQSxjQUFBLGVBQUEsZUFBQSxZQUFBLE9BQUEsWUFBQSxJQUFBLEdBQUEsNEJBQUEsT0FBQSxFQUFBLE9BQUEsTUFBQSxZQUFBLEVBQUEsU0FBQSxDQUFBO0FBQUEsR0FBQTs7O0F2QlRoQixxQkFBcUIsS0FBSyxTQUFTLEVBQUUsTUFBTSxDQUFDLFFBQVEsUUFBUSxNQUFNLEdBQUcsQ0FBQzsiLCJuYW1lcyI6WyJpbmplY3QiLCJpbmplY3QiLCJpMCIsIkNvbXBvbmVudCIsImluamVjdCIsInNpZ25hbCIsIlJvdXRlckxpbmsiLCJDb21wb25lbnQiLCJpMCIsIkNvbXBvbmVudCIsImkwIiwiQ29tcG9uZW50IiwiaW5qZWN0Iiwic2lnbmFsIiwiaW5qZWN0Iiwic2lnbmFsIiwiQ29tcG9uZW50IiwiaTAiLCJDb21wb25lbnQiLCJpbmplY3QiLCJzaWduYWwiLCJOZ0NsYXNzIiwiX2MwIiwiaW5qZWN0Iiwic2lnbmFsIiwiTmdDbGFzcyIsIkNvbXBvbmVudCIsImkwIiwiQ29tcG9uZW50IiwiaW5qZWN0Iiwic2lnbmFsIiwiaW5qZWN0Iiwic2lnbmFsIiwiQ29tcG9uZW50IiwiaTAiLCJDb21wb25lbnQiLCJpbmplY3QiLCJzaWduYWwiLCJDb21tb25Nb2R1bGUiLCJSb3V0ZXJMaW5rIiwiX2MwIiwiX2ZvclRyYWNrMCIsImluamVjdCIsInNpZ25hbCIsIkNvbW1vbk1vZHVsZSIsIlJvdXRlckxpbmsiLCJDb21wb25lbnQiLCJpMCIsImkxIiwiaW5qZWN0Iiwic2lnbmFsIiwiUm91dGVyTGluayIsIkNvbXBvbmVudCIsImkwIiwiaW5qZWN0IiwiUm91dGVyIiwiQ29tcG9uZW50IiwiUm91dGVyTGluayIsImkwIiwiQ29tcG9uZW50Iiwic2lnbmFsIiwiaW5qZWN0IiwiQ29tcG9uZW50IiwiaTAiLCJDb21wb25lbnQiLCJpbmplY3QiLCJzaWduYWwiLCJjb21wdXRlZCIsIlJvdXRlckxpbmsiLCJOZ0NsYXNzIiwiSW5qZWN0YWJsZSIsInNpZ25hbCIsInNpZ25hbCIsIkluamVjdGFibGUiLCJDb21wb25lbnQiLCJpbmplY3QiLCJzaWduYWwiLCJDb21tb25Nb2R1bGUiLCJDdXJyZW5jeVBpcGUiLCJGb3Jtc01vZHVsZSIsIlJvdXRlciIsIlJvdXRlckxpbmsiLCJvZiIsIl9mb3JUcmFjazAiLCJpbmplY3QiLCJSb3V0ZXIiLCJzaWduYWwiLCJvZiIsIkNvbW1vbk1vZHVsZSIsIkZvcm1zTW9kdWxlIiwiUm91dGVyTGluayIsIkNvbXBvbmVudCIsIkN1cnJlbmN5UGlwZSIsImkwIiwiaTEiLCJpMiIsInNpZ25hbCIsImluamVjdCIsImNvbXB1dGVkIiwiX2MwIiwiUm91dGVyTGluayIsIk5nQ2xhc3MiLCJDb21wb25lbnQiLCJpMCIsImkxIiwic2lnbmFsIiwiaW5qZWN0IiwiQ29tcG9uZW50IiwiaTAiXX0=