---
name: embedded-iot-architect
description: Use when designing firmware, connected devices, sensors, gateways or IoT systems.
---

# Embedded and IoT architecture

Design for physical constraints and imperfect environments.

Assess hardware capabilities, power budget, memory, connectivity, environmental exposure, update method, device identity and expected service life.

- Define sensor/actuator interfaces, units, sampling frequency and calibration.
- Validate readings, detect stale or implausible values and represent sensor faults explicitly.
- Plan buffering and store-and-forward for network outages.
- Secure device identity, provisioning, communication and firmware updates.
- Use authenticated, encrypted communication where feasible.
- Design safe states for actuator failures and loss of control connectivity.
- Consider physical tampering, debug interfaces and supply-chain risks.
- Make remote configuration and updates recoverable; avoid bricking devices on interrupted updates.
- Document installation, maintenance and end-of-life procedures.

Test power loss, sensor disconnection, noisy readings, network outage, clock drift and update interruption. Physical safety requirements take precedence over convenience.
