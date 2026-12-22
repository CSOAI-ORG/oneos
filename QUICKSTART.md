# 🚀 OneOS Quick Start Guide

## ⚡ **Get Running in 5 Commands**

```bash
# 1. Setup project
cd oneos
cp .env.example .env.local

# 2. Start infrastructure  
docker-compose up -d

# 3. Pull AI model
docker exec oneos-ollama ollama pull llama3.2:3b

# 4. Install and start shell
cd shell && npm install && npm run dev

# 5. Open OneOS
open http://localhost:3000
```

**🎉 OneOS is now running!**

---

## 🎯 **What You'll See**

### **1. Boot Sequence**
- Maternal Covenant loading
- Multi-Specialist Council initialization (33 nodes)
- MCP absorption layer activation
- Sovereign AI kernel ready

### **2. Desktop Interface**
- **OneOS taskbar** at top
- **Wallpaper** with OneOS branding
- **SOVEREIGN button** to activate AI (green pulse when active)
- **System status** indicators

### **3. Sovereign AI Panel**
- Slides in from right when activated
- **Multi-Specialist Council activity** ticker
- **Chat interface** with your sovereign AI
- **Tool usage** indicators

---

## 🔥 **Try These First**

### **🧠 Talk to Sovereign AI**
1. Click **SOVEREIGN** button (top right)
2. AI panel slides in
3. Ask: "What can you do?"
4. Watch it explain OneOS capabilities

### **🚀 Open App Launcher**  
1. Click OneOS logo (top left) OR press `⌘+A`
2. See native apps + absorbed platforms
3. Try clicking **Credo AI** (absorbed platform example)

### **⌨️ Use Keyboard Shortcuts**
- `⌘+Space`: Toggle Sovereign AI
- `⌘+A`: App Launcher
- `⌘+T`: Terminal

---

## 🔧 **Configuration**

### **🤖 AI Models**
```env
# Local inference (recommended)
SOVEREIGN_MODEL=llama3.2:3b

# Cloud fallback (optional)  
ANTHROPIC_API_KEY=your_key_here
```

### **🏛️ Governance**
```env
# Multi-Specialist Council settings
COUNCIL_NODES=33
CONSENSUS_THRESHOLD=0.67

# Maternal Covenant
CARE_THRESHOLD=0.85
```

---

## 🎮 **Exploring OneOS**

### **🏠 Desktop Experience**
- **Window management**: Drag, resize, minimize, maximize
- **Multi-app operation**: Multiple windows open simultaneously  
- **System monitoring**: Real-time Multi-Specialist Council + MCP status
- **Notification rail**: System alerts and activity (right edge)

### **🧠 Sovereign AI Features**
- **Persistent context**: Remembers your conversation across sessions
- **Tool integration**: Uses MCP servers for enhanced capabilities
- **Byzantine consensus**: Shows council deliberation for complex decisions
- **Care scoring**: All responses evaluated via Maternal Covenant

### **🔗 Platform Absorption**
- **Governed integration**: External platforms wrapped in compliance layer
- **Unified interface**: All platforms accessible through OneOS
- **Context sharing**: Sovereign AI learns from all absorbed interactions
- **MCP protocol**: Standard interface for any AI platform

---

## 🔍 **Troubleshooting**

### **🚫 Sovereign AI Not Responding**
```bash
# Check Ollama status
docker logs oneos-ollama

# Pull model if missing
docker exec oneos-ollama ollama pull llama3.2:3b

# Check API connectivity
curl http://localhost:11434/api/tags
```

### **💾 Database Issues**  
```bash
# Restart databases
docker-compose restart postgres redis weaviate

# Check database logs
docker logs oneos-postgres
```

### **🌐 Port Conflicts**
Default ports used:
- `3000`: OneOS Shell
- `11434`: Ollama (local AI)
- `5432`: PostgreSQL  
- `6379`: Redis
- `8080`: Weaviate
- `7474/7687`: Neo4j

Change in `docker-compose.yml` if conflicts occur.

### **🔧 Fresh Start**
```bash
# Stop everything
docker-compose down -v

# Remove all data  
docker volume prune

# Start fresh
docker-compose up -d
```

---

## 📈 **Next Steps**

### **🏢 Production Deployment**
1. Review [Deployment Guide](docs/deployment.md)
2. Configure production environment variables
3. Set up monitoring and backups
4. Enable HTTPS and security features

### **🔌 Add MCP Servers**
1. Create MCP server for new platform
2. Add to `docker-compose.yml`
3. Configure in OneOS settings
4. Platform automatically absorbed

### **🥧 Raspberry Pi Cluster**
1. Follow [Pi Cluster Guide](docs/pi-cluster.md)  
2. Deploy with K3s Kubernetes
3. Enable air-gapped sovereign operation
4. Perfect for research/edge deployment

---

## 💬 **Get Help**

- **Discord**: https://discord.com/invite/clawd
- **GitHub Issues**: Report bugs and feature requests
- **Documentation**: Full guides in `/docs` folder
- **Email**: nicholas@csoai.org

---

**🏛️ Welcome to the future of sovereign computing!** 

Your digital sovereignty starts now. 🚀