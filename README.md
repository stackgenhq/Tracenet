# Tracenet

<div align="center">

[![PyPI version](https://badge.fury.io/py/tracenet.svg)](https://badge.fury.io/py/tracenet)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python Versions](https://img.shields.io/pypi/pyversions/tracenet.svg)](https://pypi.org/project/tracenet/)

**Universal tracing middleware for agent applications with seamless integration and powerful observability.**

[Installation](#installation) •
[Quick Start](#quick-start) •
[Documentation](#documentation) •
[Examples](#examples) •
[Contributing](#contributing)

</div>

---

## 🌟 Overview

Tracenet provides a zero-configuration tracing solution for AI/ML applications. It automatically detects and instruments your frameworks while offering powerful manual instrumentation capabilities when needed.

### Architecture

The following diagram illustrates Tracenet's architecture and integration points:

```mermaid
graph TD
    A[Your Application] --> B[Tracenet Middleware]
    B --> C{Framework Detection}
    
    C -->|Auto-Detect| D[Native Integrations]
    D --> D1[OpenAI SDK]
    D --> D2[LangChain]
    D --> D3[CrewAI]
    D --> D4[Google ADK]
    D --> D5[Other Frameworks...]
    
    C -->|Manual| E[Manual Instrumentation]
    E --> E1[Decorators]
    E --> E2[Context Managers]
    E --> E3[Direct API]
    
    B --> F{Tracing Backend}
    F -->|Default| G[Langfuse]
    F -->|Extensible| H[Custom Backends]
    
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#bbf,stroke:#333,stroke-width:2px
    style C fill:#dfd,stroke:#333,stroke-width:2px
    style F fill:#dfd,stroke:#333,stroke-width:2px
    style G fill:#fdd,stroke:#333,stroke-width:2px
    style H fill:#fdd,stroke:#333,stroke-width:2px
```

## ✨ Features

- 🔄 **Zero-Configuration Setup**
  - Just import and go - no complex configuration needed
  - Automatic framework detection and integration

- 🤖 **Comprehensive Framework Support**
  - OpenAI Agents SDK
  - Google ADK
  - CrewAI
  - LangChain
  - And many more!

- 🎯 **Flexible Instrumentation**
  - Automatic framework integration
  - Manual instrumentation when needed
  - Rich context management

- 🔌 **Extensible Backend System**
  - Default Langfuse integration
  - Expandable to other tracing systems

- 🚀 **Full Async Support**
  - Native async/await support
  - Non-blocking operations

## 🚀 Quick Start

### Installation

```bash
pip install tracenet
```

### Basic Usage

The simplest way to use Tracenet is to just import it:

```python
# Just import the package - it automatically sets up tracing
import tracenet

# Your existing code will now be traced automatically!
```

### Manual Instrumentation

For more control, use the manual instrumentation features:

```python
from tracenet import trace, start_span, start_generation

# Decorator for automatic function tracing
@trace(name="my_function")
def my_function(arg1, arg2):
    return arg1 + arg2

# Context manager for manual tracing
with start_span("manual_operation") as span:
    result = perform_operation()
    span.update(output=result)

# Special handling for LLM generations
with start_generation("text_generation", model="gpt-4") as span:
    response = llm.generate("Hello!")
    span.update(output=response)
```

### Tracing Flow

The following diagram shows how Tracenet handles different types of traces:

```mermaid
sequenceDiagram
    participant App as Your Application
    participant TN as Tracenet
    participant Backend as Tracing Backend
    
    Note over App,Backend: Automatic Framework Detection
    App->>TN: Import tracenet
    TN->>TN: Detect frameworks
    TN->>TN: Configure integrations
    
    Note over App,Backend: Manual Instrumentation
    App->>TN: @trace decorator
    TN->>Backend: Start span
    App->>TN: Execute function
    TN->>Backend: Update span
    TN->>Backend: End span
    
    Note over App,Backend: Context Managers
    App->>TN: start_span()
    TN->>Backend: Create span
    App->>TN: Operation execution
    App->>TN: span.update()
    TN->>Backend: Update span data
    TN->>Backend: Close span
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `TRACENET_TRACER` | Tracing backend to use | `langfuse` |
| `TRACENET_SERVICE_NAME` | Service name for traces | `agent_service` |
| `AGENT_NAME` | Agent identifier for traces | None |

### Langfuse Backend Configuration

| Variable | Required | Description |
|----------|----------|-------------|
| `LANGFUSE_PUBLIC_KEY` | Yes | Your Langfuse public key |
| `LANGFUSE_SECRET_KEY` | Yes | Your Langfuse secret key |
| `LANGFUSE_HOST` | No | Custom Langfuse host |

## 📚 API Reference

### Automatic Tracing

Just import the package and it will automatically:
- Detect and instrument supported frameworks
- Set up appropriate tracing backends
- Configure default settings

### Manual Instrumentation

#### Decorators

```python
@trace(name="custom_name", tags=["tag1", "tag2"])
def my_function():
    pass
```

#### Context Managers

```python
with start_span("operation_name", tags=["tag1"]) as span:
    result = operation()
    span.update(output=result)

with start_generation("text_gen", model="gpt-4") as span:
    response = llm.generate("prompt")
    span.update(output=response)
```

### Agent Configuration

```python
from tracenet import set_agent_name

# Set agent name for all traces
set_agent_name('MyAgentName')

# Or use environment variable (recommended)
# AGENT_NAME=MyProductionAgent
```

### Utility Functions

```python
from tracenet import flush

# Manually flush traces to backend
flush()
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
Made with ❤️ by the Tracenet Team
</div> 