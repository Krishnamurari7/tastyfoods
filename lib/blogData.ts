export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  date: string;
  category: string;
  image: string;
  readTime: number;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Why Premium Protein-Rich Paneer is a Game Changer for Your Diet",
    slug: "premium-protein-rich-paneer-benefits",
    excerpt: "Discover the health benefits of our Zero Cholesterol, High Fiber, and Lactose-Free Paneer that redefines healthy eating.",
    content: `
      <p>Paneer has always been a staple in many households, but not all paneer is created equal. The new <strong>Tasty Foods Delights Premium Protein Rich Paneer</strong> is designed for the modern, health-conscious individual who refuses to compromise on taste or nutrition.</p>
      
      <h2>The Health Breakdown</h2>
      <p>What makes this paneer stand out on the shelf? It addresses the most common dietary concerns associated with dairy products.</p>
      
      <h3>1. Zero Cholesterol</h3>
      <p>Heart health is a priority for everyone. Unlike traditional full-fat dairy products that can be heavy on cholesterol, this premium paneer offers a <strong>Zero Cholesterol</strong> formulation. This means you can enjoy your favorite Palak Paneer or Paneer Tikka without worrying about your heart health.</p>
      
      <h3>2. High Protein Powerhouse</h3>
      <p>Protein is the building block of life. Whether you are a fitness enthusiast looking to build muscle or just want to maintain a balanced diet, this paneer is packed with high-quality protein. It provides the sustained energy you need to get through the day.</p>
      
      <h3>3. Lactose-Free & High Fiber</h3>
      <p>One of the biggest innovations in this product is that it is <strong>Lactose-Free</strong>. Many people avoid dairy due to bloating or digestion issues, but this paneer ensures you get the calcium and texture of dairy without the discomfort. Added to that, its <strong>High Fiber</strong> content aids in digestion, making it a truly gut-friendly superfood.</p>
      
      <h2>Culinary Versatility</h2>
      <p>From grilling to crumbling into salads, the texture holds up beautifully. It absorbs flavors well, making it the perfect star ingredient for both spicy curries and light, refreshing wraps.</p>
      
      <p>Upgrade your meals today with a block of freshness that cares for your health!</p>
    `,
    author: "Astha Sharma",
    authorAvatar: "/girl.jpg",
    date: "2025-12-23",
    category: "Healthy Eating",
    image: "/Product2.png",
    readTime: 5,
    tags: ["Paneer", "Protein", "Lactose Free", "Healthy Diet"],
  },
  {
    id: "2",
    title: "Embrace the Creamy Goodness: The Ultimate Soft Tofu Guide",
    slug: "soft-creamy-tofu-guide",
    excerpt: "Experience the 'Taste That Loves You Back' with our Soft and Creamy Tofu—the perfect plant-based protein for your kitchen.",
    content: `
      <p>Plant-based eating isn't just a trend; it's a lifestyle shift towards sustainability and wellness. Enter <strong>Tasty Foods Delights Tofu</strong>, a product that promises "Taste That Loves You Back." If you've been on the fence about tofu, this Soft and Creamy variety is the perfect introduction.</p>
      
      <h2>Why Choose Soft & Creamy Tofu?</h2>
      <p>Texture is everything when it comes to tofu. Many people struggle with the rubbery texture of firm tofu, but our <strong>Soft and Creamy</strong> version offers a melt-in-your-mouth experience that mimics the richness of soft cheeses and heavy creams.</p>
      
      <h3>1. The Perfect Dairy Alternative</h3>
      <p>For vegans and those with dairy allergies, this tofu is a miracle worker. Its creamy consistency makes it an excellent substitute for:</p>
      <ul>
        <li>Heavy cream in soups</li>
        <li>Ricotta in lasagnas</li>
        <li>Scrambled eggs for breakfast</li>
      </ul>
      
      <h3>2. A Canvas for Flavor</h3>
      <p>Tofu is known for its ability to absorb flavors, and this premium pack is no exception. Whether you are making a spicy Mapo Tofu or blending it into a chocolate mousse, it adapts perfectly to both savory and sweet dishes.</p>
      
      <h3>3. Nutrient-Dense</h3>
      <p>Derived from organic sources, this Tofu is naturally high in protein and contains all nine essential amino acids. It’s a guilt-free way to add richness to your meals while keeping your calorie count in check.</p>
      
      <h2>Recipe Idea: 5-Minute Tofu Smoothie</h2>
      <p>Don't just cook it—blend it! Add a chunk of this soft tofu to your morning berry smoothie. It adds a protein boost and an incredibly creamy texture without altering the fruity taste.</p>
      
      <p>Make the switch to a plant-based protein that doesn't compromise on texture or joy.</p>
    `,
    author: "Saurabh Singh",
    authorAvatar: "/boy.jpg",
    date: "2025-12-12",
    category: "Vegan Lifestyle",
    image: "/Product1.png",
    readTime: 6,
    tags: ["Tofu", "Vegan"],
  },
];

export const blogCategories = [
  "All",
  "Nutrition",
  "Sustainability",
  "Lifestyle",
  "Recipes",
];

