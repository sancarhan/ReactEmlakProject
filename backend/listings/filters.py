import django_filters as df

from .models import Listing


class ListingFilter(df.FilterSet):
    city = df.CharFilter(lookup_expr="iexact")
    min_price = df.NumberFilter(field_name="price", lookup_expr="gte")
    max_price = df.NumberFilter(field_name="price", lookup_expr="lte")
    min_m2 = df.NumberFilter(field_name="m2", lookup_expr="gte")
    min_beds = df.NumberFilter(field_name="beds", lookup_expr="gte")

    class Meta:
        model = Listing
        fields = ["mode", "cat", "type", "agent"]
