import 'package:flutter/material.dart';

void main() {
  runApp(const SynapseApp());
}

class SynapseApp extends StatelessWidget {
  const SynapseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Synapse',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        primaryColor: Colors.deepPurpleAccent,
        scaffoldBackgroundColor: const Color(0xFF121212),
      ),
      home: const HomeScreen(),
    );
  }
}

// ==========================================
// 1. THE DATA MODEL & CONTENT
// ==========================================

class Topic {
  final String title;
  final String concept;
  final String formula;
  final String analogy;

  Topic({
    required this.title,
    required this.concept,
    required this.formula,
    required this.analogy,
  });
}

// Here is the content extracted EXACTLY from your PDF
final List<Topic> dualNatureTopics = [
  Topic(
    title: "1. Discovery & Types of Emission",
    concept: "Photoelectric effect is ejecting electrons by light of suitable frequency. Discovered by Hertz, laws by Lenard. Types of emission: Thermionic (heat), Field (strong electric field), Photo-electric (light).",
    formula: "Work Function (\u03D5) = Minimum energy to escape.",
    analogy: "Thermionic = boiling water to steam. Field = pulling a magnet to a fridge. Photo = knocking a door down with a battering ram (photon).",
  ),
  Topic(
    title: "2. Quantum Theory & Photons",
    concept: "Energy propagates in packets called photons. Energy is directly proportional to frequency. Rest mass is zero, but effective mass is inversely proportional to wavelength.",
    formula: "E = h\u03BD = hc/\u03BB = 12400/\u03BB (eV-\u00C5)\np = h/\u03BB\nm = h/(c\u03BB)",
    analogy: "Wave theory says light is a continuous river. Quantum theory says it's a machine gun firing water pellets (photons).",
  ),
  Topic(
    title: "3. Intensity & Radiation Pressure",
    concept: "Intensity is energy per unit area per unit time. Photons carry momentum, so they exert force. Reflecting surfaces feel twice the force of absorbing surfaces.",
    formula: "I = P/A = n(h\u03BD)/A\nForce (Reflecting) = 2P/c\nForce (Absorbing) = P/c",
    analogy: "Throwing a tennis ball at a wall (absorbing) vs throwing a bouncy ball (reflecting). The bouncy ball pushes the wall harder.",
  ),
  Topic(
    title: "4. Lenard's Experiment",
    concept: "Stopping potential (V0) is the negative voltage needed to stop the fastest electrons. It measures max kinetic energy. Intensity affects current, frequency affects stopping potential.",
    formula: "K(max) = eV0\nNo time lag (~10^-9 s)",
    analogy: "Stopping potential is like putting a speed bump on a hill. Only the fastest cars (electrons) can make it over.",
  ),
  Topic(
    title: "5. Einstein's Equation & Graphs",
    concept: "Light consists of quanta. One photon interacts with one electron. Kinetic energy cannot be negative, so hv > \u03D5. Slope of K(max) vs frequency graph is always Planck's constant (h).",
    formula: "K(max) = h\u03BD - \u03D5\nQuantum Efficiency = n(e) / n(ph)",
    analogy: "Like gravitation and electrostatics: different constants, same inverse-square shape. Here, all metals share the same slope 'h' on a graph, just different y-intercepts (\u03D5).",
  ),
];

// ==========================================
// 2. UI SCREENS
// ==========================================

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Synapse 🧬⚡', style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: ListView(
        padding: const EdgeInsets.all(16.0),
        children: [
          const Text('Physics', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.blueAccent)),
          const SizedBox(height: 10),
          Card(
            color: const Color(0xFF1E1E1E),
            child: ListTile(
              title: const Text('Modern Physics: Dual Nature', style: TextStyle(fontWeight: FontWeight.bold)),
              subtitle: const Text('5 Topics • Complete'),
              trailing: const Icon(Icons.arrow_forward_ios, color: Colors.deepPurpleAccent),
              onTap: () => Navigator.push(context, MaterialPageRoute(builder: (context) => const ChapterScreen())),
            ),
          ),
        ],
      ),
    );
  }
}

class ChapterScreen extends StatelessWidget {
  const ChapterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dual Nature of Matter')),
      body: ListView.builder(
        padding: const EdgeInsets.all(16.0),
        itemCount: dualNatureTopics.length,
        itemBuilder: (context, index) {
          final topic = dualNatureTopics[index];
          return Card(
            color: const Color(0xFF1E1E1E),
            margin: const EdgeInsets.only(bottom: 12),
            child: ListTile(
              title: Text(topic.title, style: const TextStyle(fontWeight: FontWeight.bold)),
              trailing: const Icon(Icons.play_circle_fill, color: Colors.deepPurpleAccent),
              onTap: () => Navigator.push(context, MaterialPageRoute(builder: (context) => TopicDetailScreen(topic: topic))),
            ),
          );
        },
      ),
    );
  }
}

class TopicDetailScreen extends StatelessWidget {
  final Topic topic;
  const TopicDetailScreen({super.key, required this.topic});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(topic.title)),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Concept Card
            _buildCard(
              title: "Concept Summary",
              content: topic.concept,
              icon: Icons.lightbulb,
              color: Colors.amberAccent,
            ),
            const SizedBox(height: 16),
            // Formula Card
            _buildCard(
              title: "Formulas to Master",
              content: topic.formula,
              icon: Icons.functions,
              color: Colors.lightBlueAccent,
            ),
            const SizedBox(height: 16),
            // Analogy Card
            _buildCard(
              title: "The Synapse (Analogy)",
              content: topic.analogy,
              icon: Icons.psychology,
              color: Colors.greenAccent,
            ),
            const SizedBox(height: 30),
            
            // The Game Button
            ElevatedButton(
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.deepPurpleAccent,
                padding: const EdgeInsets.symmetric(vertical: 16),
              ),
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Mini-game coming in the next step!')),
                );
              },
              child: const Text('PLAY MINI-GAME', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildCard({required String title, required String content, required IconData icon, required Color color}) {
    return Card(
      color: const Color(0xFF1E1E1E),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, color: color, size: 28),
                const SizedBox(width: 10),
                Text(title, style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: color)),
              ],
            ),
            const Divider(color: Colors.grey, height: 24),
            Text(content, style: const TextStyle(fontSize: 16, height: 1.5)),
          ],
        ),
      ),
    );
  }
}
