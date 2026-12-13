from datetime import datetime, timezone
import ast
import operator


# Allowed mathematical operations
OPERATORS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.FloorDiv: operator.floordiv,
    ast.Mod: operator.mod,
    ast.Pow: operator.pow,
    ast.USub: operator.neg,
    ast.UAdd: operator.pos,
}


def calculate(expression: str):
    """Safely evaluate a basic mathematical expression."""

    def evaluate(node):
        if isinstance(node, ast.Constant):
            if type(node.value) in (int, float):
                return node.value

        elif isinstance(node, ast.BinOp):
            operation = OPERATORS.get(type(node.op))

            if operation is None:
                raise ValueError("Unsupported operation")

            left = evaluate(node.left)
            right = evaluate(node.right)

            if isinstance(node.op, ast.Pow) and abs(right) > 10:
                raise ValueError("Exponent too large")

            return operation(left, right)

        elif isinstance(node, ast.UnaryOp):
            operation = OPERATORS.get(type(node.op))

            if operation is not None:
                return operation(evaluate(node.operand))

        raise ValueError("Invalid mathematical expression")

    try:
        tree = ast.parse(expression, mode="eval")
        return evaluate(tree.body)
    except (SyntaxError, TypeError, ZeroDivisionError, OverflowError):
        raise ValueError("Invalid mathematical expression")

def get_current_time():
    """Return the current UTC date and time."""
    return datetime.now(timezone.utc).isoformat()

# Tools available to ORBIT
TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "calculator",
            "description": "Calculate a mathematical expression.",
            "parameters": {
                "type": "object",
                "properties": {
                    "expression": {
                        "type": "string",
                        "description": "Mathematical expression to calculate.",
                    }
                },
                "required": ["expression"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_current_time",
            "description": "Get the current date and time in UTC.",
            "parameters": {
                "type": "object",
                "properties": {},
                "required": [],
            },
        },
    },
]


# Execute a requested tool
def execute_tool(name: str, arguments: dict):
    if name == "calculator":
        return calculate(arguments["expression"])

    if name == "get_current_time":
        return get_current_time()

    raise ValueError(f"Unknown tool: {name}")
