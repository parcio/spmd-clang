void test();

int main()
{
    __attribute__((abi_tag("test")))
    int x = 0;

    for(int i = 0; i < 10; i++) {
        x += i;
    }   
}
