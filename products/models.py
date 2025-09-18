from django.db import models
from django.core.validators import MinValueValidator
from storages.backends.s3boto3 import S3Boto3Storage

class Category(models.Model):
    title = models.CharField(max_length=100)
    slug = models.SlugField(max_length=200, unique=True)
    class Meta:
        verbose_name_plural = 'categories'
    def __str__(self):
        return self.title


class Product(models.Model):
    name = models.CharField(max_length=200)
    description  = models.TextField()
    price = models.IntegerField(validators=[MinValueValidator(1)])
    category = models.ForeignKey(Category,on_delete=models.SET_NULL,blank=True,null=True,related_name='product')
    created = models.DateTimeField(auto_now_add=True)
    class Meta:
        ordering = ('-created',)
    def __str__(self):
        return f'{self.name}  '
class ProductImage(models.Model):
    product = models.ForeignKey(Product,on_delete=models.CASCADE,related_name='images')
    image = models.ImageField(storage=S3Boto3Storage())
    def __str__(self):
        return f'{self.product}'










