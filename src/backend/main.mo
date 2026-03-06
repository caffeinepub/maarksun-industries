import Text "mo:core/Text";

actor {
  public query ({ caller }) func greet(name : Text) : async Text {
    "Hello, " # name # "! Welcome to Maarksun Industries India Private Limited.";
  };

  public query ({ caller }) func healthCheck() : async Text {
    "Backend is running smoothly!";
  };
};
