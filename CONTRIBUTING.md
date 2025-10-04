# Contributing to Cardivya

Thank you for your interest in contributing to Cardivya! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. By participating in this project, you agree to abide by our code of conduct, which emphasizes respect, collaboration, and professionalism.

## How to Contribute

### Reporting Issues

If you encounter a bug or have a feature request, please open an issue on GitHub with the following information:

- **Clear Title**: Summarize the issue in a few words
- **Detailed Description**: Provide context and steps to reproduce (for bugs)
- **Expected Behavior**: Describe what you expected to happen
- **Actual Behavior**: Describe what actually happened
- **Environment**: Include relevant system information (OS, browser, version)
- **Screenshots**: If applicable, add screenshots to illustrate the issue

### Submitting Pull Requests

We welcome pull requests for bug fixes, new features, and documentation improvements. Please follow these steps:

1. **Fork the Repository**: Create your own fork of the project
2. **Create a Branch**: Use a descriptive branch name (e.g., `feature/add-heart-rate-monitoring` or `fix/authentication-bug`)
3. **Make Changes**: Implement your changes following our coding standards
4. **Write Tests**: Add or update tests to cover your changes
5. **Run Tests**: Ensure all tests pass (`npm test` or `pytest`)
6. **Update Documentation**: Update relevant documentation if needed
7. **Commit Changes**: Use clear, descriptive commit messages
8. **Push to Fork**: Push your changes to your forked repository
9. **Open Pull Request**: Submit a pull request with a detailed description

### Pull Request Guidelines

- **One Feature Per PR**: Keep pull requests focused on a single feature or fix
- **Test Coverage**: Maintain or improve test coverage (minimum 80%)
- **Code Quality**: Follow existing code style and conventions
- **Documentation**: Update documentation for any user-facing changes
- **Commit Messages**: Use clear, descriptive commit messages following conventional commits format
- **Review Process**: Be responsive to feedback and requested changes

## Development Setup

### Prerequisites

- Node.js 18+ or Python 3.11+
- Docker (optional, for containerized development)
- Git

### Local Development

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/cardiHealth.git
cd cardiHealth

# Add upstream remote
git remote add upstream https://github.com/rhondadaley1-ui/cardiHealth.git

# Install dependencies
npm install  # or pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Run development server
npm run dev  # or python app.py

# Run tests
npm test  # or pytest
```

## Coding Standards

### General Principles

- **Clean Code**: Write readable, maintainable code
- **DRY Principle**: Don't repeat yourself
- **SOLID Principles**: Follow object-oriented design principles
- **Security First**: Always consider security implications
- **HIPAA Compliance**: Ensure all code handling patient data is HIPAA-compliant

### JavaScript/TypeScript

- Use ESLint and Prettier for code formatting
- Follow Airbnb JavaScript Style Guide
- Use TypeScript for type safety
- Write JSDoc comments for public APIs

### Python

- Follow PEP 8 style guide
- Use type hints for function signatures
- Write docstrings for all public functions and classes
- Use Black for code formatting

### Testing

- Write unit tests for all new features
- Maintain minimum 80% code coverage
- Use meaningful test descriptions
- Test edge cases and error conditions

### Documentation

- Update README.md for user-facing changes
- Add inline comments for complex logic
- Document API endpoints and parameters
- Include examples in documentation

## Project Structure

Understanding the project structure will help you navigate the codebase:

```
cardiHealth/
├── src/              # Source code
│   ├── api/          # API endpoints
│   ├── components/   # UI components
│   ├── services/     # Business logic
│   ├── models/       # Data models
│   └── utils/        # Utility functions
├── docs/             # Documentation
├── tests/            # Test suites
│   ├── unit/         # Unit tests
│   ├── integration/  # Integration tests
│   └── e2e/          # End-to-end tests
├── infra/            # Infrastructure as code
└── scripts/          # Build and deployment scripts
```

## Compliance Requirements

### HIPAA Compliance

All code that handles Protected Health Information (PHI) must:

- Use encryption for data at rest and in transit
- Implement proper access controls
- Log all access to PHI
- Follow minimum necessary principle
- Be reviewed by compliance team before merging

### Accessibility

- Follow WCAG 2.1 Level AA standards
- Test with screen readers
- Ensure keyboard navigation works
- Maintain proper color contrast ratios

### Security

- Never commit secrets or API keys
- Use environment variables for configuration
- Validate all user inputs
- Implement proper authentication and authorization
- Follow OWASP security best practices

## Review Process

All contributions go through a review process:

1. **Automated Checks**: CI/CD pipeline runs tests and linters
2. **Code Review**: At least one maintainer reviews the code
3. **Compliance Review**: For HIPAA-related changes
4. **Testing**: Manual testing in staging environment
5. **Approval**: Final approval from project maintainers
6. **Merge**: Changes are merged to main branch

## Communication

### Channels

- **GitHub Issues**: For bug reports and feature requests
- **Pull Requests**: For code discussions
- **Email**: For security concerns (see SECURITY.md)

### Best Practices

- Be respectful and professional
- Provide constructive feedback
- Ask questions if something is unclear
- Be patient with review process

## Recognition

We value all contributions and recognize our contributors:

- Contributors are listed in project documentation
- Significant contributions are highlighted in release notes
- Active contributors may be invited to join the core team

## License

By contributing to Cardivya, you agree that your contributions will be licensed under the MIT License.

## Questions?

If you have questions about contributing, please open an issue with the "question" label, and a maintainer will respond.

---

Thank you for helping make Cardivya better! Your contributions help us transform cardiovascular care for millions of people.
