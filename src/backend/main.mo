import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Migration "migration";

(with migration = Migration.run)
actor {
  public type Product = {
    id : Nat;
    title : Text;
    description : Text;
    imageUrl : Text;
    originalPrice : Float;
    discountedPrice : Float;
    store : Text;
    category : Text;
    affiliateLink : Text;
    rating : Float;
    reviewCount : Nat;
    isFeatured : Bool;
    isActive : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  // Mixin Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var productCounter = 0;
  var totalClicks = 0;

  let products = Map.empty<Nat, Product>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Management
  public shared ({ caller }) func addProduct(product : Product) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };

    let id = productCounter;
    productCounter += 1;

    let newProduct : Product = {
      product with
      id;
      isActive = true;
    };

    products.add(id, newProduct);
    id;
  };

  public shared ({ caller }) func updateProduct(id : Nat, product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };

    if (not products.containsKey(id)) {
      Runtime.trap("Product not found!");
    };
    let updatedProduct : Product = {
      product with
      isActive = true;
    };
    products.add(id, updatedProduct);
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };

    if (not products.containsKey(id)) {
      Runtime.trap("Product not found!");
    };
    products.remove(id);
  };

  public shared ({ caller }) func toggleProductActive(id : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can toggle products");
    };

    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found!") };
      case (?product) {
        let updatedProduct = { product with isActive = not product.isActive };
        products.add(id, updatedProduct);
        updatedProduct.isActive;
      };
    };
  };

  // Product Retrieval (Public - no auth required)
  public query func getProduct(id : Nat) : async ?Product {
    products.get(id);
  };

  public query func getAllActiveProducts() : async [Product] {
    products.values().toArray().filter(func(product) { product.isActive });
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(product) { product.category == category });
  };

  public query func getFeaturedProducts() : async [Product] {
    products.values().toArray().filter(func(product) { product.isFeatured and product.isActive });
  };

  public query func getProductsByStore(store : Text) : async [Product] {
    products.values().toArray().filter(func(product) { product.store == store });
  };

  public query func searchProducts(keyword : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        product.title.contains(#text keyword) or product.description.contains(#text keyword);
      }
    );
  };

  public query func getStoreStats() : async [(Text, Nat)] {
    let storeCounts = Map.empty<Text, Nat>();

    for ((_, product) in products.entries()) {
      switch (storeCounts.get(product.store)) {
        case (null) { storeCounts.add(product.store, 1) };
        case (?count) {
          storeCounts.add(product.store, count + 1);
        };
      };
    };
    storeCounts.toArray();
  };

  // Click Tracking (Public - allows tracking from all users including guests)
  public shared ({ caller }) func incrementClicks() : async () {
    totalClicks += 1;
  };

  public query ({ caller }) func getTotalClicks() : async Nat {
    totalClicks;
  };
};
