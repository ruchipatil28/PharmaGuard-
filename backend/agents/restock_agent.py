class RestockAgent:

    def suggest(self, medicines):

        result = []

        for m in medicines:

            if m.quantity < 20:

                result.append({
                    "medicine": m.name,
                    "recommended_order": 100
                })

        return result