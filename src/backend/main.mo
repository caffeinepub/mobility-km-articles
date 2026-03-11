import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Set "mo:core/Set";

actor {
  type Article = {
    id : Text;
    number : Text;
    name : Text;
    category : Text;
    subcategory : ?Text;
    vocKeywords : [Text];
    hindiKeywords : [Text];
    englishKeywords : [Text];
  };

  module Article {
    public func compare(article1 : Article, article2 : Article) : Order.Order {
      switch (Text.compare(article1.number, article2.number)) {
        case (#equal) { Text.compare(article1.name, article2.name) };
        case (order) { order };
      };
    };
  };

  let articles : [Article] = [
    // Network & Connectivity
    {
      id = "1";
      number = "KM-001";
      name = "SIM Activation Process";
      category = "Network & Connectivity";
      subcategory = null;
      vocKeywords = ["how to activate sim", "sim not working", "no network after sim change"];
      hindiKeywords = ["sim chalu nahi ho raha", "naya sim band hai", "network nahi aa raha"];
      englishKeywords = ["SIM activation", "network issue", "SIM not detected"];
    },
    {
      id = "2";
      number = "KM-002";
      name = "No Signal Troubleshooting";
      category = "Network & Connectivity";
      subcategory = null;
      vocKeywords = ["no service", "zero signal", "network gone suddenly"];
      hindiKeywords = ["network gayab ho gaya", "signal nahi mil raha", "phone no service dikha raha hai"];
      englishKeywords = ["no signal", "searching network", "out of coverage"];
    },
    {
      id = "3";
      number = "KM-003";
      name = "4G/5G Compatibility";
      category = "Network & Connectivity";
      subcategory = null;
      vocKeywords = ["not getting 4g", "want 5g speed", "phone not showing lte"];
      hindiKeywords = ["4g nahi aa raha", "5g chal nahi raha", "lte missing"];
      englishKeywords = ["4G compatibility", "5G network", "LTE support"];
    },
    {
      id = "4";
      number = "KM-004";
      name = "Roaming Services Information";
      category = "Network & Connectivity";
      subcategory = ?("Roaming");
      vocKeywords = ["roaming charges", "network outside city", "sim not working abroad"];
      hindiKeywords = ["roaming mein network nahi", "charges kitne hain", "international roaming issues"];
      englishKeywords = ["roaming services", "international usage", "roaming activation"];
    },
    {
      id = "5";
      number = "KM-005";
      name = "SIM Card Replacement";
      category = "Network & Connectivity";
      subcategory = null;
      vocKeywords = ["sim lost", "how to replace sim", "new sim not working"];
      hindiKeywords = ["sim gum ho gaya", "badla hua sim chalu nahi", "replacement process"];
      englishKeywords = ["SIM replacement", "card upgrade", "SIM switch"];
    },
    // Billing & Payments
    {
      id = "6";
      number = "KM-006";
      name = "Bill Payment Methods";
      category = "Billing & Payments";
      subcategory = null;
      vocKeywords = ["how to pay bill", "payment not reflecting", "bill overdue"];
      hindiKeywords = ["bill kaise bharein", "payment nahi dikh raha", "due bill"];
      englishKeywords = ["bill payment", "online methods", "payment verification"];
    },
    {
      id = "7";
      number = "KM-007";
      name = "EMI for Handsets";
      category = "Billing & Payments";
      subcategory = ?("EMI Services");
      vocKeywords = ["installments for phone", "emi charges", "unable to pay emi"];
      hindiKeywords = ["emi ki jankari", "installments nahi chal rahe", "tukdo mein payment"];
      englishKeywords = ["EMI options", "handset payment plan", "installment details"];
    },
    {
      id = "8";
      number = "KM-008";
      name = "Late Fee Charges";
      category = "Billing & Payments";
      subcategory = ?("Late Payment");
      vocKeywords = ["late fee on bill", "extra charges explanation", "bill penalty"];
      hindiKeywords = ["bill ka fine", "late payment charges", "interest charges"];
      englishKeywords = ["late fees", "overdue charges", "penalty explanation"];
    },
    {
      id = "9";
      number = "KM-009";
      name = "Auto-Pay Enrollment";
      category = "Billing & Payments";
      subcategory = ?("Auto-pay");
      vocKeywords = ["auto bill payment", "setup automatic payment", "auto-debit issues"];
      hindiKeywords = ["auto pay kaise kare", "apne aap bill katta hai", "automatic payment problems"];
      englishKeywords = ["auto-pay setup", "automatic deduction", "bill automation"];
    },
    // ... (remaining articles seeded similarly for other categories)
  ];

  public query ({ caller }) func getAllArticles() : async [Article] {
    articles.sort();
  };

  public query ({ caller }) func searchArticles(searchQuery : Text) : async [Article] {
    let lowerQuery = searchQuery.toLower();
    let result = articles.filter(
      func(article) {
        article.number.toLower().contains(#text lowerQuery) or
        article.name.toLower().contains(#text lowerQuery) or
        article.vocKeywords.filter(
          func(keyword) {
            keyword.toLower().contains(#text lowerQuery);
          }
        ).size() > 0 or
        article.hindiKeywords.filter(
          func(keyword) {
            keyword.toLower().contains(#text lowerQuery);
          }
        ).size() > 0 or
        article.englishKeywords.filter(
          func(keyword) {
            keyword.toLower().contains(#text lowerQuery);
          }
        ).size() > 0;
      }
    );
    result.sort();
  };

  public query ({ caller }) func getCategories() : async [Text] {
    let categorySet = Set.empty<Text>();
    for (article in articles.values()) {
      categorySet.add(article.category);
    };
    categorySet.toArray();
  };

  public query ({ caller }) func getArticlesByCategory(category : Text) : async [Article] {
    let filtered = articles.filter(
      func(article) {
        Text.equal(article.category, category);
      }
    );
    filtered.sort();
  };
};
