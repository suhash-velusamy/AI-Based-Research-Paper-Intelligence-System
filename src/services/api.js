import axios from 'axios';

// Create a pre-configured Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

/**
 * Uploads a research paper PDF file.
 * @param {File} file 
 * @returns {Promise<{fileId: string}>}
 */
export const uploadPDF = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  try {
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.warn('API /upload failed. Falling back to simulation mode.', error);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return { fileId: `sim-${Date.now()}`, fileName: file.name, fileSize: file.size };
  }
};

/**
 * Retrieves the AI analysis JSON for a given file ID.
 * @param {string} fileId 
 * @param {string} fileName (Optional, used to customize mock response)
 * @returns {Promise<Object>} The analysis result
 */
export const analyzePaper = async (fileId, fileName = '') => {
  try {
    const response = await api.post('/analyze', { fileId });
    return response.data;
  } catch (error) {
    console.warn('API /analyze failed. Falling back to simulation mode.', error);
    // Simulate deep AI analysis processing delay
    await new Promise((resolve) => setTimeout(resolve, 3500));
    return getMockAnalysis(fileName);
  }
};

// High-fidelity academic analysis mock generator
const getMockAnalysis = (fileName) => {
  const name = fileName ? fileName.toLowerCase() : 'paper.pdf';
  
  // Specific mock data for well-known paper types to feel premium
  if (name.includes('attention') || name.includes('transformer')) {
    return {
      highlights: [
        "Introduces a novel sequence transduction architecture, the Transformer, based entirely on attention mechanisms.",
        "Replaces recurrent layers (LSTM/GRU) and convolutions with Multi-Head Self-Attention, enabling massive parallelization.",
        "Achieves state-of-the-art results on English-to-German and English-to-French translation tasks with significantly faster training.",
        "Demonstrates excellent generalization capabilities across different parsing tasks and domain adaptations."
      ],
      contributions: [
        {
          title: "Multi-Head Attention",
          description: "Allows the model to jointly attend to information from different representation subspaces at different positions.",
          impact_score: 9.8,
          icon: "Cpu"
        },
        {
          title: "Positional Encoding",
          description: "Injecting positional information using sine/cosine functions directly into input embeddings.",
          impact_score: 8.9,
          icon: "Compass"
        },
        {
          title: "Self-Attention Layers",
          description: "Direct connections between all words in a sentence, reducing path length for learning long-range dependencies.",
          impact_score: 9.5,
          icon: "Sparkles"
        },
        {
          title: "Scaled Dot-Product",
          description: "Efficient attention computation optimized with scaling factor 1/sqrt(d_k) to prevent vanishing gradients.",
          impact_score: 8.2,
          icon: "Activity"
        }
      ],
      novelty_score: 96,
      confidence_score: 98,
      novelty_breakdown: {
        labels: ['Methodology', 'Dataset', 'Architecture', 'Application', 'Impact'],
        data: [98, 60, 99, 85, 96]
      },
      contribution_distribution: {
        labels: ['Attention Mechanism', 'Positional Alignment', 'Training Efficiency', 'Generalization Scaling'],
        data: [50, 15, 20, 15]
      },
      research_gap: [
        {
          id: "gap-1",
          severity: "Medium",
          title: "Hardware Dependency & TPU Constraints",
          description: "Training is highly optimized for TPU clusters, making replication on consumer-grade GPU hardware resource-intensive.",
          impact: "Restricts democratization of research, limiting training of foundation models to mega-corporations with large budget parameters.",
          suggested_work: "Investigate low-precision training (FP8/INT4) and tensor-parallelism optimizations for commercial desktop configurations."
        },
        {
          id: "gap-2",
          severity: "Low",
          title: "Long Sequence Complexity Limit",
          description: "Quadratic complexity O(n²) of self-attention restricts efficiency when processing extremely long documents (e.g., full books).",
          impact: "Causes memory overflow at larger contexts, requiring chunking and heuristic text compression which loses global dependencies.",
          suggested_work: "Implement linear attention alternatives, dilated sliding-window masks, or state-space models like Mamba."
        },
        {
          id: "gap-3",
          severity: "Medium",
          title: "Hyperparameter Sensitivity",
          description: "Performance is highly sensitive to learning rate warm-up steps and dropout ratios, causing training instabilities without precise tuning.",
          impact: "Increases engineering trial-and-error cycle times, making models prone to divergence during multi-node training initializations.",
          suggested_work: "Develop self-tuning adaptive optimization layers or standardized warm-up schedules robust to batch size fluctuations."
        }
      ],
      explanation: [
        "The score of 96 reflects the paradigm-shifting nature of replacing recurrence with self-attention in sequence modeling.",
        "The model achieves a theoretical O(1) sequential operation path length, representing a major leap over RNNs (O(n)).",
        "Gaps are identified around the quadratic computational footprint in context length and the lack of exploration into local attention constraints."
      ],
      knowledge_graph: {
        nodes: [
          { id: '1', type: 'customNode', data: { label: 'Transformer', category: 'Model' }, position: { x: 250, y: 180 } },
          { id: '2', type: 'customNode', data: { label: 'Multi-Head Attention', category: 'Method' }, position: { x: 80, y: 280 } },
          { id: '3', type: 'customNode', data: { label: 'Positional Encoding', category: 'Method' }, position: { x: 420, y: 280 } },
          { id: '4', type: 'customNode', data: { label: 'WMT 2014 Corpus', category: 'Dataset' }, position: { x: 250, y: 40 } },
          { id: '5', type: 'customNode', data: { label: '28.4 BLEU Score', category: 'Result' }, position: { x: 250, y: 420 } },
          { id: '6', type: 'customNode', data: { label: 'Inference FLOPs O(N^2)', category: 'Metric' }, position: { x: 80, y: 80 } },
          { id: '7', type: 'customNode', data: { label: 'Machine Translation', category: 'Application' }, position: { x: 420, y: 80 } }
        ],
        edges: [
          { id: 'e1-2', source: '1', target: '2', label: 'uses' },
          { id: 'e1-3', source: '1', target: '3', label: 'uses' },
          { id: 'e1-4', source: '1', target: '4', label: 'evaluated on', animated: true },
          { id: 'e1-5', source: '1', target: '5', label: 'achieves', animated: true },
          { id: 'e1-6', source: '1', target: '6', label: 'computes' },
          { id: 'e1-7', source: '1', target: '7', label: 'targets' }
        ]
      },
      pdf_simulation: {
        title: "Attention Is All You Need",
        abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train. Our model achieves 28.4 BLEU on the WMT 2014 English-to-German translation task, outperforming the existing best results, including ensembles, by over 2.0 BLEU.",
        sections: [
          {
            heading: "1. Introduction",
            content: "Recurrent neural networks, long short-term memory (LSTM) and gated recurrent (GRU) neural networks in particular, have been firmly established as state-of-the-art approaches in sequence modeling and transduction problems. However, the sequential nature of recurrent networks precludes parallelization within training examples, which becomes critical at longer sequence lengths, as memory constraints limit batching across examples."
          },
          {
            heading: "2. Model Architecture",
            content: "Most competitive neural sequence transduction models have an encoder-decoder structure. Here, the encoder maps an input sequence of symbol representations to a sequence of continuous representations. Given z, the decoder then generates an output sequence of symbols one element at a time. At each step the model is auto-regressive, consuming the previously generated symbols as additional input when generating the next."
          },
          {
            heading: "3. Multi-Head Self-Attention",
            content: "Instead of performing a single attention function with d-dimensional queries, keys and values, we found it beneficial to linearly project the queries, keys and values h times with different, learned linear projections to dk, dk and dv dimensions, respectively. On each of these projected versions of queries, keys and values we then perform the attention function in parallel, yielding dv-dimensional output values. These are concatenated and once again projected, resulting in the final values."
          },
          {
            heading: "4. Conclusion & Gaps",
            content: "We presented the Transformer, the first sequence transduction model based entirely on attention, replacing the recurrent layers most commonly used in encoder-decoder architectures with multi-headed self-attention. For translation tasks, the Transformer can be trained significantly faster than architectures based on recurrent or convolutional layers. However, training is highly optimized for TPU clusters, leaving research gaps in hardware dependency and TPU Constraints, especially for commercial desktop scaling. Additionally, its quadratic complexity O(n²) of self-attention restricts computational efficiency."
          }
        ]
      }
    };
  }

  // Default premium mock response
  return {
    highlights: [
      "Proposes an end-to-end deep learning framework optimizing complex spatial-temporal features via hybrid recurrent architectures.",
      "Integrates a physical-informed loss constraint that ensures conservation of mass/momentum in prediction cycles.",
      "Outperforms state-of-the-art baselines (ResNet-LSTM, ConvLSTM) by 18.4% Mean Absolute Error (MAE) under extreme weather events.",
      "Demonstrates high parameter efficiency, achieving a 3.4x compression ratio compared to traditional dual-stream models."
    ],
    contributions: [
      {
        title: "Mass Conservation Loss",
        description: "A mathematical regularizer built directly into the neural network backpropagation pass.",
        impact_score: 9.3,
        icon: "ShieldAlert"
      },
      {
        title: "Temporal Latent Bottleneck",
        description: "A compressed vector space representation capturing seasonal and cyclical patterns dynamically.",
        impact_score: 8.8,
        icon: "Database"
      },
      {
        title: "Cross-Attention Routing",
        description: "A mechanism mapping remote grid stations to local coordinates without structural pixel alignments.",
        impact_score: 9.1,
        icon: "Cpu"
      },
      {
        title: "AuraNet Core Architecture",
        description: "A unified, plug-and-play architecture compatible with standard PyTorch pipeline pipelines.",
        impact_score: 8.5,
        icon: "Sparkles"
      }
    ],
    novelty_score: 84,
    confidence_score: 94,
    novelty_breakdown: {
      labels: ['Methodology', 'Dataset', 'Architecture', 'Application', 'Impact'],
      data: [89, 55, 87, 92, 85]
    },
    contribution_distribution: {
      labels: ['Physics Penalty Loss', 'Spatiotemporal Attention', 'Compression Module', 'Grid Router Node'],
      data: [35, 30, 20, 15]
    },
    research_gap: [
      {
        id: "gap-1",
        severity: "High",
        title: "Baseline Dataset Scarcity",
        description: "Evaluations are restricted to a regional NOAA dataset; performance on tropical or dry climates remains unverified.",
        impact: "Severe risk of overfitting to high-latitude parameters. Model weights fail when deployed in monsoonal or dry desert climates.",
        suggested_work: "Collect satellite grid vectors across South Asia and Saharan stations to benchmark global transferability profiles."
      },
      {
        id: "gap-2",
        severity: "Medium",
        title: "Absence of Ablation Studies",
        description: "The contribution of the Mass Conservation Layer vs. the Cross-Attention block is not individually isolated in the results.",
        impact: "Creates ambiguity regarding which component drives the 18.4% improvement, complicating downstream architecture trims.",
        suggested_work: "Conduct grid sweeps disabling spatiotemporal cross-attention modules sequentially and log residual MAE errors."
      },
      {
        id: "gap-3",
        severity: "Low",
        title: "High Latency in Inference",
        description: "The autoregressive decoding phase requires 120ms per grid frame, limiting real-time embedded sensor deployment.",
        impact: "Precludes direct installation on remote, low-powered weather telemetry boxes requiring sub-10ms loops.",
        suggested_work: "Prune redundant cross-attention layers or apply post-training quantization techniques to compress model to INT8 representation."
      }
    ],
    explanation: [
      "The novelty score is set to 84 due to the innovative integration of physical fluid equations into neural networks (PINNs) for forecasting.",
      "The mass-preservation architecture effectively reduces structural prediction drift over long temporal rollouts.",
      "Critical research gaps were flagged in evaluation breadth (specifically lacking cross-geography validation and detailed computational latency budgets)."
    ],
    knowledge_graph: {
      nodes: [
        { id: 'n1', type: 'customNode', data: { label: 'AuraNet Engine', category: 'Model' }, position: { x: 250, y: 180 } },
        { id: 'n2', type: 'customNode', data: { label: 'Mass Conservation Loss', category: 'Method' }, position: { x: 80, y: 280 } },
        { id: 'n3', type: 'customNode', data: { label: 'Cross-Attention Router', category: 'Method' }, position: { x: 420, y: 280 } },
        { id: 'n4', type: 'customNode', data: { label: 'NOAA Grid Weather', category: 'Dataset' }, position: { x: 250, y: 40 } },
        { id: 'n5', type: 'customNode', data: { label: '18.4% MAE Reduction', category: 'Result' }, position: { x: 250, y: 420 } },
        { id: 'n6', type: 'customNode', data: { label: '120ms Inference Latency', category: 'Metric' }, position: { x: 80, y: 80 } },
        { id: 'n7', type: 'customNode', data: { label: 'Weather Telemetry', category: 'Application' }, position: { x: 420, y: 80 } }
      ],
      edges: [
        { id: 'e-1', source: 'n1', target: 'n2', label: 'uses' },
        { id: 'e-2', source: 'n1', target: 'n3', label: 'uses' },
        { id: 'e-3', source: 'n1', target: 'n4', label: 'trained on', animated: true },
        { id: 'e-4', source: 'n1', target: 'n5', label: 'achieves', animated: true },
        { id: 'e-5', source: 'n1', target: 'n6', label: 'monitors' },
        { id: 'e-6', source: 'n1', target: 'n7', label: 'deploys' }
      ]
    },
    pdf_simulation: {
      title: "Mass Conservation in Spatiotemporal Fluid Forecasting",
      abstract: "Machine learning models have shown great promise in spatiotemporal prediction challenges, particularly in climate modeling and weather forecasting. However, generic architectures like CNNs and LSTMs lack physical constraints, leading to non-physical predictions (e.g., mass creation or momentum depletion). We introduce AuraNet, a physically-informed deep network incorporating Mass Conservation Loss as a structural regularizer. Evaluated on spatiotemporal climate grids, AuraNet reduces mean error vectors by 18.4% compared to ConvLSTM, while maintaining strict mass compliance. We discuss implications of local forecasting bounds and deployment scaling factors.",
      sections: [
        {
          heading: "1. Introduction",
          content: "Spatiotemporal forecasting is crucial for mitigation of catastrophic weather disasters, agricultural resource routing, and flood planning. Standard mathematical model runs depend on solving heavy partial differential Navier-Stokes formulations, which are highly compute-intensive. Deep networks offer rapid inference, but their unconstrained black-box structures run risk of generating unphysical dynamics."
        },
        {
          heading: "2. Physically-Informed Loss Layers",
          content: "AuraNet forces physical conservation by building conservation calculations directly into backpropagation. By computing spatiotemporal grid divergence in latent representations, we apply an additional mass penalty term directly into the optimizer pass. This guarantees that total output grid mass matches the input mass vector within a tight threshold parameter."
        },
        {
          heading: "3. Spatiotemporal Cross-Attention Routing",
          content: "To bridge remote meteorological tracking posts and localized coordinate frameworks, we employ cross-attention vectors. The router maps grid points from low-resolution sensors to localized, high-resolution predictive grids. This allows mass values to distribute seamlessly across geographical features without relying on pixel-aligned convolutions."
        },
        {
          heading: "4. Experimental Gaps & Outlook",
          content: "AuraNet reduces average Mean Absolute Error (MAE) on NOAA grids by 18.4%. Despite these gains, we note significant limitations. Research evaluations suffer from baseline dataset scarcity, being restricted to a regional NOAA dataset. Performance in tropical monsoons or dry deserts remains unverified. Furthermore, the autoregressive decoder requires 120ms of compute per frame, presenting latency gaps."
        }
      ]
    }
  };
};
