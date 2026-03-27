import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type OldActor = {
    totalClicks : Nat;
  };

  type NewProduct = {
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

  type NewActor = {
    products : Map.Map<Nat, NewProduct>;
    totalClicks : Nat;
    productCounter : Nat;
  };

  // Migration function
  public func run(old : OldActor) : NewActor {
    {
      products = Map.empty<Nat, NewProduct>();
      totalClicks = old.totalClicks;
      productCounter = 0;
    };
  };
};
