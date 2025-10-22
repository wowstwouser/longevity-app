# 🌟 Longevity & Wellness Mind Map Navigator

An interactive browser-based application for exploring health and longevity topics through dynamic mind maps and hierarchical list views.

## 🎯 Features

### Mind Map View
- **Interactive Visualization**: Draggable, node-based diagrams powered by ReactFlow
- **Automatic Layout**: Two layout algorithms via ELK.js:
  - **Top-Down**: Hierarchical with staggered children (NETWORK_SIMPLEX)
  - **Left-to-Right**: Hierarchical with aligned children (BRANDES_KOEPF)
- **Color-Coded Categories**:
  - 🟢 **Green (#caffbf)**: Diet & Nutrition
  - 🟠 **Orange (#ffd6a5)**: Exercise & Movement
  - 🔵 **Blue (#9bf6ff)**: Mental Health
  - 🔷 **Light Blue (#a8dadc)**: General/Other
- **Navigation**: Pan, zoom, and explore with minimap and controls

### List View
- **Hierarchical Display**: Clean, organized text-based view
- **Styled Content**: Color-coded key phrases and sections
  - Focus nodes (yellow highlights)
  - Category headers (blue)
  - Limit/Avoid warnings (red)
- **Rich HTML Rendering**: Preserves formatting and structure

### UI Controls
- **Topic Selector**: Dropdown with 80+ health topics including:
  - Cancer prevention (Colon, Breast, Lung, Skin)
  - Cardiovascular health (Heart disease, Stroke, Hypertension)
  - Metabolic conditions (Type 2 Diabetes, Obesity)
  - Cognitive health (Alzheimer's, Cognitive decline)
  - Mental health (Depression, Anxiety)
  - And many more...
- **View Mode Toggle**: Switch between Mind Map and List View
- **Layout Selector**: Choose layout algorithm (Mind Map only)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd longevity-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🛠️ Technical Stack

- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Mind Map Library**: ReactFlow
- **Layout Engine**: ELK.js (Eclipse Layout Kernel)
- **Styling**: CSS3 with modern flexbox and gradients

## 📁 Project Structure

```
longevity-app/
├── src/
│   ├── components/
│   │   ├── MindMapView.tsx      # Mind map visualization component
│   │   ├── ListView.tsx         # List view component
│   │   └── ListView.css         # List view styles
│   ├── data/
│   │   └── healthTopics.ts      # Complete health data (80+ topics)
│   ├── utils/
│   │   └── htmlParser.ts        # HTML to tree structure parser
│   ├── App.tsx                  # Main application component
│   ├── App.css                  # Main application styles
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── package.json
└── README.md
```

## 🎨 Color Coding System

The application uses intelligent keyword matching to automatically categorize nodes:

- **Diet/Nutrition**: Keywords like diet, food, nutrition, vegetables, protein, fiber
- **Exercise/Movement**: Keywords like exercise, training, cardio, strength, walking
- **Mental Health**: Keywords like mental, stress, meditation, cognitive, sleep
- **Default**: All other content

## 📊 Data Source

The application includes evidence-based health information for 80+ topics covering:
- Cancer prevention and screening
- Cardiovascular health
- Metabolic disorders
- Bone and joint health
- Mental and cognitive health
- Age-related conditions
- Lifestyle factors

## ⚠️ Disclaimer

This tool provides evidence-based health information for educational purposes only. Always consult qualified healthcare professionals for personalized medical advice, diagnosis, or treatment.

## 📝 License

This project is created for educational purposes.

## 🤝 Contributing

This is a complete, standalone application. Feel free to fork and modify for your own use cases.

## 🐛 Troubleshooting

### Development server won't start
- Ensure all dependencies are installed: `npm install`
- Check that port 5173 is available
- Try clearing the cache: `rm -rf node_modules .vite && npm install`

### Mind map not rendering
- Check browser console for errors
- Ensure ReactFlow and ELK.js are properly installed
- Try refreshing the page

### Styling issues
- Clear browser cache
- Ensure all CSS files are being imported correctly

## 📞 Support

For issues or questions, please refer to the documentation or create an issue in the project repository.

---

Built with ❤️ using React, TypeScript, ReactFlow, and ELK.js
