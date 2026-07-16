alias Backend.Repo
alias Backend.Menu.MenuItem

# Delete all menu items to make seeds idempotent
Repo.delete_all(MenuItem)

# Seed items
items = [
  %{
    name: "Truffle Parmesan Fries",
    description: "Crispy double-cooked hand-cut fries, white truffle oil, grated parmesan, fresh parsley, served with garlic aioli.",
    price: 850,
    image_url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600",
    category: "Appetizers",
    dietary_attributes: ["vegetarian", "gluten-free"]
  },
  %{
    name: "Avocado Toast",
    description: "Toasted sourdough bread, smashed fresh Hass avocados, cherry tomatoes, microgreens, chia seeds, lemon zest drizzle.",
    price: 1100,
    image_url: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600",
    category: "Appetizers",
    dietary_attributes: ["vegetarian", "vegan", "dairy-free"]
  },
  %{
    name: "Crispy Cauliflower Wings",
    description: "Tender cauliflower florets, beer battered and crispy fried, tossed in your choice of buffalo or sweet chili sauce.",
    price: 975,
    image_url: "https://images.unsplash.com/photo-1624462966581-bc6d768cbce5?auto=format&fit=crop&q=80&w=600",
    category: "Appetizers",
    dietary_attributes: ["vegetarian", "vegan", "dairy-free"]
  },
  %{
    name: "Superfood Quinoa Bowl",
    description: "Fluffy tri-color quinoa, roasted sweet potatoes, kale, organic edamame, pumpkin seeds, tahini-lemon dressing.",
    price: 1450,
    image_url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600",
    category: "Mains",
    dietary_attributes: ["vegetarian", "vegan", "gluten-free", "dairy-free"]
  },
  %{
    name: "Classic Prime Beef Burger",
    description: "8oz grass-fed beef patty, sharp cheddar cheese, butter lettuce, heirloom tomato, house pickle, brioche bun, served with fries.",
    price: 1650,
    image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
    category: "Mains",
    dietary_attributes: []
  },
  %{
    name: "Pan-Seared Atlantic Salmon",
    description: "Fresh sustainably sourced salmon filet, garlic herb butter, grilled asparagus, lemon herb jasmine rice.",
    price: 2400,
    image_url: "https://images.unsplash.com/photo-1485921325814-a501aa6f8429?auto=format&fit=crop&q=80&w=600",
    category: "Mains",
    dietary_attributes: ["gluten-free", "keto"]
  },
  %{
    name: "Spicy Tuna Poke Bowl",
    description: "Diced sushi-grade yellowfin tuna, cucumber, mango, avocado, spicy sriracha mayo, sesame seeds, over brown rice.",
    price: 1850,
    image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600",
    category: "Mains",
    dietary_attributes: ["gluten-free", "dairy-free"]
  },
  %{
    name: "Warm Chocolate Lava Cake",
    description: "Decadent dark chocolate cake with a molten chocolate center, served with a scoop of Madagascar vanilla bean ice cream.",
    price: 950,
    image_url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
    category: "Desserts",
    dietary_attributes: ["vegetarian"]
  },
  %{
    name: "Organic Acai Superfruit Bowl",
    description: "Pureed organic acai topped with gluten-free granola, sliced banana, strawberries, blueberries, organic honey.",
    price: 1050,
    image_url: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=600",
    category: "Desserts",
    dietary_attributes: ["vegetarian", "vegan", "gluten-free", "dairy-free"]
  },
  %{
    name: "Matcha Green Tea Latte",
    description: "Premium ceremonial-grade Uji matcha whisked with steamed oat milk and a touch of organic agave syrup.",
    price: 575,
    image_url: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600",
    category: "Drinks",
    dietary_attributes: ["vegetarian", "vegan", "gluten-free", "dairy-free"]
  },
  %{
    name: "Cold Brew Tonic",
    description: "Slow-steeped cold brew coffee topped with premium tonic water and a slice of fresh orange over ice.",
    price: 500,
    image_url: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600",
    category: "Drinks",
    dietary_attributes: ["vegetarian", "vegan", "gluten-free", "dairy-free", "keto"]
  }
]

unless Mix.env() == :test do
  try do
    Enum.each(items, fn attrs ->
      %MenuItem{}
      |> MenuItem.changeset(attrs)
      |> Repo.insert!()
    end)
    IO.puts("Successfully seeded #{length(items)} menu items!")
  rescue
    e ->
      IO.puts("⚠️ Warning: Database seeding was skipped or failed. This is expected until you implement the Ecto migrations and schema fields!")
      IO.inspect(e)
  end
end
